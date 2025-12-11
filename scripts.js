// Fetch tasks from server
const loadTasks = () => {
    $.get("/api/tasks", (response) => {
        if (response.statusCode === 200) {
            console.log("Tasks loaded:", response.data);
            displayCards(response.data);
        }
    });
};

// Render cards on the page
const displayCards = (items) => {
    $("#taskCards").empty(); // clear old cards

    items.forEach((item) => {
        let card = `
            <div class="col s12 m6 l4">
                <div class="card blue-grey darken-1">
                    <div class="card-content white-text">
                        <span class="card-title">${item.title}</span>
                        <p><strong>Priority:</strong> ${item.priority}</p>
                        <p><strong>Due:</strong> ${item.dueDate}</p>
                        <p>${item.notes}</p>
                    </div>
                </div>
            </div>
        `;
        $("#taskCards").append(card);
    });
};

// Submit new task
const submitTask = () => {
    let formData = {
        title: $("#title").val(),
        priority: $("#priority").val(),
        dueDate: $("#dueDate").val(),
        notes: $("#notes").val(),
    };

    $.post("/api/tasks", formData, (response) => {
        if (response.statusCode === 200) {
            M.toast({ html: "Task added!" });
            loadTasks();         // refresh cards
            $("#taskForm")[0].reset(); // clear form
        }
    });
};

$(document).ready(function () {
    loadTasks(); // Load tasks on page load

    $("#submitTask").click(() => {
        submitTask();
    });
});
