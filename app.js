/*
 * IBM Bob JavaScript Improvement Lab - STARTER CODE
 *
 * This application works, but it intentionally contains common performance
 * and maintainability problems for the workshop exercises.
 *
 * The comments explain what each part does. During the lab, IBM Bob should
 * identify and improve the code.
 */

// These global variables keep data that several functions use.
// Global mutable state is simple, but it becomes difficult to manage in a
// larger application.
var allTickets = [];
var allAgents = [];
var allCustomers = [];

// This makes a Promise that finishes after a delay.
// It simulates a call to a remote server without needing a real backend.
function fakeApiCall(data, delay) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(data);
    }, delay);
  });
}

// Create enough sample records to make inefficient browser code noticeable.
function createTickets() {
  var subjects = [
    "Payment failed during checkout",
    "Cannot reset account password",
    "Invoice contains the wrong address",
    "Mobile application is very slow",
    "Order status is not updating",
    "Refund has not reached the customer",
    "Dashboard does not show new data",
    "Unable to upload an attachment",
  ];
  var priorities = ["Low", "Medium", "High", "Critical"];
  var statuses = ["Open", "Open", "In progress", "Resolved"];
  var tickets = [];

  for (var i = 1; i <= 600; i++) {
    tickets.push({
      id: i,
      subject: subjects[i % subjects.length],
      priority: priorities[i % priorities.length],
      status: statuses[i % statuses.length],
      agentId: (i % 12) + 1,
      customerId: (i % 80) + 1,
    });
  }

  return tickets;
}

function createAgents() {
  var agents = [];
  for (var i = 1; i <= 12; i++) {
    agents.push({ id: i, name: "Agent " + i });
  }
  return agents;
}

function createCustomers() {
  var customers = [];
  for (var i = 1; i <= 80; i++) {
    customers.push({ id: i, name: "Customer " + i });
  }
  return customers;
}

/*
 * PROBLEM AREA 1: slow data loading
 *
 * "await" pauses this function until one request is finished. These three
 * independent requests are made one after another, so their delays add up.
 */
async function loadDashboard() {
  var button = document.getElementById("loadButton");
  var status = document.getElementById("status");

  button.disabled = true;
  status.textContent = "Loading tickets, agents, and customers...";
  var start = performance.now();

  allTickets = await fakeApiCall(createTickets(), 700);
  allAgents = await fakeApiCall(createAgents(), 700);
  allCustomers = await fakeApiCall(createCustomers(), 700);

  var loadDuration = Math.round(performance.now() - start);
  document.getElementById("loadMetric").textContent = loadDuration + " ms";

  updateSummary(allTickets);
  renderTickets(allTickets);

  document.getElementById("searchInput").disabled = false;
  button.disabled = false;
  button.textContent = "Reload dashboard";
  status.textContent = "Loaded " + allTickets.length + " tickets";
}

/*
 * PROBLEM AREA 2: inefficient rendering
 *
 * Every "+=" changes innerHTML. The browser repeatedly parses and rebuilds the
 * list. The find() calls also scan the same arrays again for every ticket.
 */
function renderTickets(tickets) {
  var start = performance.now();
  var list = document.getElementById("ticketList");
  list.innerHTML = "";

  for (var i = 0; i < tickets.length; i++) {
    var ticket = tickets[i];
    var agent = allAgents.find(function (item) {
      return item.id === ticket.agentId;
    });
    var customer = allCustomers.find(function (item) {
      return item.id === ticket.customerId;
    });

    list.innerHTML +=
      '<article class="ticket-card" data-priority="' +
      ticket.priority +
      '">' +
      '<div class="ticket-meta"><span>#' +
      ticket.id +
      "</span><span>" +
      ticket.priority +
      "</span></div>" +
      "<h3>" +
      ticket.subject +
      "</h3>" +
      '<div class="ticket-owner"><span>' +
      customer.name +
      '</span><span class="pill">' +
      ticket.status +
      "</span></div>" +
      '<div class="ticket-owner"><span>Owner</span><span>' +
      agent.name +
      "</span></div>" +
      "</article>";
  }

  if (tickets.length === 0) {
    list.innerHTML = '<p class="empty-state">No matching tickets.</p>';
  }

  var renderDuration = Math.round(performance.now() - start);
  document.getElementById("renderMetric").textContent = renderDuration + " ms";
  document.getElementById("resultMessage").textContent =
    "Showing " + tickets.length + " of " + allTickets.length + " tickets";
}

function updateSummary(tickets) {
  var open = tickets.filter(function (ticket) {
    return ticket.status === "Open";
  }).length;
  var critical = tickets.filter(function (ticket) {
    return ticket.priority === "Critical";
  }).length;

  document.getElementById("totalCount").textContent = tickets.length;
  document.getElementById("openCount").textContent = open;
  document.getElementById("criticalCount").textContent = critical;
}

// This deliberately blocks the browser for a short time. It represents a
// complicated calculation often found in a real legacy application.
function slowCalculation() {
  var stopAt = performance.now() + 90;
  while (performance.now() < stopAt) {
    // The browser cannot respond to the user while this loop is running.
  }
}

/*
 * PROBLEM AREA 3: work on every keyboard event
 *
 * This handler performs filtering, rendering, summary calculations, and a slow
 * calculation after EVERY typed character. Fast typing makes the page feel
 * unresponsive. A common improvement is called "debouncing."
 */
function searchTickets() {
  var start = performance.now();
  var searchText = document.getElementById("searchInput").value.toLowerCase();

  slowCalculation();

  var filteredTickets = allTickets.filter(function (ticket) {
    var agent = allAgents.find(function (item) {
      return item.id === ticket.agentId;
    });
    return (
      ticket.subject.toLowerCase().includes(searchText) ||
      ticket.priority.toLowerCase().includes(searchText) ||
      ticket.status.toLowerCase().includes(searchText) ||
      agent.name.toLowerCase().includes(searchText)
    );
  });

  renderTickets(filteredTickets);
  updateSummary(filteredTickets);

  var searchDuration = Math.round(performance.now() - start);
  document.getElementById("searchMetric").textContent =
    searchDuration + " ms";
}

// Connect the HTML buttons and input field to the JavaScript functions.
document.getElementById("loadButton").addEventListener("click", loadDashboard);
document.getElementById("searchInput").addEventListener("input", searchTickets);
