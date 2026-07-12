import { createElement } from "./functions/dom.js";
import { fetchJSON } from "./functions/api.js";
import { TodoList } from "./components/TodoList.js";
try {
  const todos = await fetchJSON(
    "https://jsonplaceholder.typicode.com/todos?_limit=5"
  );
  const list = new TodoList(todos);
  list.appendTo(document.querySelector('#todolist'));
} catch (e) {
    console.log(e)
  const alertElement = createElement("div", {
    class: "alert alert-danger m-2",
    role: "alert",
  });
  alertElement.innerText = "impossible de charger les éléments";
  document.body.prepend(alertElement);
}
