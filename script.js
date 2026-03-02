$(document).ready(function () {

    function updateStats() {
        let total = $("li").length;
        let completed = $(".completed").length;
        let uncompleted = total - completed;

        $("#stats").text("Completed: " + completed + " | Uncompleted: " + uncompleted);
    }

    $("#addBtn").click(function () {
        let task = $("#taskInput").val().trim();

        if (task !== "") {
            $("#taskList").append(`
                <li>
                    <span class="taskText">${task}</span>
                    <div class="actions">
                        <button class="editBtn">Edit</button>
                        <button class="deleteBtn">Delete</button>
                    </div>
                </li>
            `);
            $("#taskInput").val("");
            updateStats();
        }
    });

    // mark complete
    $("#taskList").on("click", ".taskText", function () {
        $(this).toggleClass("completed");
        updateStats();
    });

    // delete
    $("#taskList").on("click", ".deleteBtn", function () {
        $(this).closest("li").remove();
        updateStats();
    });

    // edit
    $("#taskList").on("click", ".editBtn", function () {
        let text = $(this).closest("li").find(".taskText");
        let newText = prompt("Edit task:", text.text());
        if (newText !== null) {
            text.text(newText);
        }
    });

});