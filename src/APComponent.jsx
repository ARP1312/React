import style from "/APComponent.module.css";
import InlineCSS from "./InlineCSS";
import './App.css';
import ComponentBased from "./ComponentBased";

export default function APComponent() {
    
let actors = ["Tom cruise","jonny depp","keanu reeves","will smith","brad pitt"];

return (
<>

<h1 className={style['title']}>CSS modules testing</h1>
 
 <ul>
    {actors.map((heros) => (
        <li className={style["actor1"]}>{heros}</li>
    ))}
 </ul>



<InlineCSS></InlineCSS>
<ComponentBased></ComponentBased>

</>
);

}