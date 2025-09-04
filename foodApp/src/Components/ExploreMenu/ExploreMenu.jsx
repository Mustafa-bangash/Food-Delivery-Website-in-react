import React from "react";
import "./ExploreMenu.css";
import { menu_list } from "../../assets/assets";
const ExploreMenu = ({categary, setCategary}) => {
  return (
    <div className="explore-menu" id="explore-menu">
      <h1>Explore our Menu</h1>
      <p className="explore-menu-text">
        Choose from a diverse menu featuring a delectable array{" "}
      </p>
      <div className="explore-menu-list">
        {menu_list.map((e, i) => {
          return (
            <div onClick={()=>setCategary(prev=>prev===e.menu_name?"All":e.menu_name)} 
            key={i} className="explore-menu-list-item">
              <img className={categary === e.menu_name? "active":""} src={e.menu_image} alt={e.menu_name} />
              <p>{e.menu_name}</p>
            </div>
          );
        })}
      </div>
      <hr />
    </div>
  );
};

export default ExploreMenu;
