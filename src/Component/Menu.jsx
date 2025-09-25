import React from "react";
import { Home, Users, Calendar } from "react-feather"; // example icons

const menuItems = [
  { id: 1, title: "Dashboard", url: "/", icon: Home },
  { id: 2, title: "Employee", url: "/addemp", icon: Users },
  { id: 3, title: "Calendar", url: "/calender", icon: Calendar },
];

const Sidebar = () => {
  return (
    <div className="">
 <aside className="sidebar py-3 px-3">
      <ul>
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.id}>
              <Icon size={16} style={{ marginRight: "8px" }} />
              <a href={item.url}>{item.title}</a>
            </li>
          );
        })}
      </ul>
    </aside>
    </div>
   
  );
};

export default Sidebar;
