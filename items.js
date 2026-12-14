document.addEventListener("keydown",e=>{
  if(e.key==="1"&&localStorage.getItem("slot1Item")==="Super Orange"){
    let hp=parseInt(localStorage.getItem("playerHP")||"100",10)+200;
    localStorage.setItem("playerHP",hp);localStorage.removeItem("slot1Item");
    alert("Used Super Orange! +200 HP. (Key [1] unassigned)");
    if(document.getElementById("hp-count"))document.getElementById("hp-count").innerText=hp;
  }
  if(e.key.toLowerCase()==="m"&&localStorage.getItem("slotMItem")==="Mystery Orb"){
    localStorage.removeItem("slotMItem");
    if(Math.random()<0.5){
      let c=parseInt(localStorage.getItem("coins")||"0",10)+100;localStorage.setItem("coins",c);
      alert("Mystery Orb gave +100 Coins! (Key [M] unassigned)");
      if(document.getElementById("coin-count"))document.getElementById("coin-count").innerText=c;
    }else{
      let hp=parseInt(localStorage.getItem("playerHP")||"100",10)+500;localStorage.setItem("playerHP",hp);
      alert("Mystery Orb healed +500 HP! (Key [M] unassigned)");
      if(document.getElementById("hp-count"))document.getElementById("hp-count").innerText=hp;
    }
  }
});
