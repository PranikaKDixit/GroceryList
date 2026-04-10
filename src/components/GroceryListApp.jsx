import { useEffect,useState } from "react";

export default function GroceryListApp() {
  const [items, setItems] = useState([
    { id: 1, text: "Milk", completed: false },
    { id: 2, text: "Eggs", completed: false },
    { id: 3, text: "Bread", completed: false },
  ]);

  const [input, setInput] = useState(()=>{
    const saved = localStorage.getItem("grocery-items");
    return saved? JSON.parse(saved)
    :[
        { id:1, text:"Milk", completed:false},
        { id:2, text:"Eggs", completed:false},
        { id:3, text:"Bread", completed:false},
    ];
  });

  const addItem = () => {
    if (!input.trim()) return;

    const newItem = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setItems([...items, newItem]);
    setInput("");
  };

  const toggleItem = (id) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  const deleteItem = (id) =>{
    setItems(items.filter((item) => item.id !== id));
  };

  useEffect(()=> {
    localStorage.setItem("grocery-items", JSON.stringify(items));
  },[items]);

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl p-6">
        <h1 className="text-3xl font-bold mb-6 text-black">
          Grocery List
        </h1>

        <div className="flex gap-3 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e)=> e.key === "Enter" && addItem()}
            placeholder="Add grocery item..."
            className="flex-1 border rounded-2xl px-4 py-3 text-black"
          />

          <button
            onClick={addItem}
            className="bg-black text-white px-5 rounded-2xl"
          >
            Add
          </button>
        </div>

        <div className="space-y-3">
          {items.map((item, index) => (
            <div
              key={item.id}
              className="flex items-center gap-4 border rounded-2xl p-4"
            >
              <input
                type="checkbox"
                checked={item.completed}
                onChange={() => toggleItem(item.id)}
                className="w-5 h-5 cursor-pointer"
              />

              <span className="font-semibold w-6">
                {index + 1}.
              </span>

              <span
                className={
                  item.completed
                    ? "line-through text-gray-400"
                    : "text-black"
                }
              >
                {item.text}
              </span>

              <button
                onClick={() => deleteItem(item.id)}
                className="ml-auto text-red-500 font-semibold"
              >
                Delete
              </button>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}