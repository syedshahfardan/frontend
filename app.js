const Api_key="?key=215cc4d747c74acebb7201904262005";
let URL="https://api.weatherapi.com/v1";
let current_weather="/current.json";
let param="&q=karachi";
let link=`${URL}${current_weather}${Api_key}${param}`;
let data=fetch(link);
let ws;
function f1(){
    data.then((resolved)=>{
    return resolved.json();
})
.then((resolved)=>{
   ws=resolved.current.wind_mph;
   let wind_speed=document.getElementsByClassName(`wind_speed`);
   wind_speed[0].innerHTML=ws
wind_speed[0].classList.add(`pr-[5px]`)
let temp_1=document.getElementById(`degree_1`)
        temp_1.innerHTML=`${resolved.current.temp_c}&deg;C`;
        let time_1=document.getElementById(`time`);
        let date=new Date(resolved.location.localtime)
        let cleanTime = date.toLocaleTimeString( 'en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true}
);
time_1.innerHTML=cleanTime;
})
.catch((error)=>{
    console.log("Error: ",error);
})


}
function f2(){
let wind_speed_3=document.getElementsByClassName(`wind_speed_3`);
    param="&q=islamabad";
    let link=`${URL}${current_weather}${Api_key}${param}`;
    let f=fetch(link);
    f.then((result) => {
        return result.json()
    })
    .then((rsp)=>{
        let ws_3=rsp.current.wind_kph;
        wind_speed_3[0].innerHTML=ws_3;
        wind_speed_3[0].classList.add(`pr-[5px]`)
        let temp_2=document.getElementById(`degree_2`)
        temp_2.innerHTML=`${rsp.current.temp_c}&deg;C`;
        let time_1=document.getElementById(`time_1`);
        let date=new Date(rsp.location.localtime)
        let cleanTime = date.toLocaleTimeString( 'en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true}
);
time_1.innerHTML=cleanTime;

    })
    .catch((err) => {
        console.log("Error here",err)
    });
}

function f3(){
let wind_speed_2=document.getElementsByClassName(`wind_speed_2`);
    param="&q=lahore";
    let link=`${URL}${current_weather}${Api_key}${param}`;
    let f=fetch(link);
    f.then((result) => {
        return result.json()
    })
    .then((rsp)=>{
        let ws_2=rsp.current.wind_kph;
        wind_speed_2[0].innerHTML=ws_2;
        wind_speed_2[0].classList.add(`pr-[5px]`)
        let temp=document.getElementById(`degree_3`)
        temp.innerHTML=`${rsp.current.temp_c}&deg;C`;
        let time_1=document.getElementById(`time_2`);
        let date=new Date(rsp.location.localtime)
        let cleanTime = date.toLocaleTimeString( 'en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true}
);
time_1.innerHTML=cleanTime;

    })
    .catch((err) => {
        console.log("Error here",err)
    });
}
let darkmode
function bn(){
    darkmode=!darkmode
    if(darkmode){
        let xp=document.getElementById(`xv`);
        let kj=document.getElementById(`kj`);
        kj.innerHTML=`Light Mode`;
        xp.classList.remove(`bg-gradient-to-br`,`from-[#1B1E2C]`,`to-[#0F111A]`)
        xp.classList.toggle(`bg-white`)
    }
    else{
        let xp=document.getElementById(`xv`);
         let kj=document.getElementById(`kj`);
         kj.innerHTML=`Dark Mode`;
        xp.classList.remove(`bg-gradient-to-br`,`from-[#1B1E2C]`,`to-[#0F111A]`,)
        xp.classList.add(`bg-gradient-to-br`,`from-[#1B1E2C]`,`to-[#0F111A]`)

    }
}
// f5();
function f5(ev){
    let search=document.getElementById(`search`);
    let text=''
    if(ev.key==="Enter"){
        text=search.value;
        console.log(text);
        let param="&q="+text.toString();
    let link=`${URL}${current_weather}${Api_key}${param}`;
    let data=fetch(link);
    
    data.then((resolved)=>{
        return resolved.json();
    })
    .then((resolved)=>{
        ws=resolved.current.wind_mph;
        let wind_speed=document.getElementsByClassName(`wind_speed`);
        wind_speed[0].innerHTML=ws
        wind_speed[0].classList.add(`pr-[5px]`)
        let temp_1=document.getElementById(`degree_1`)
        temp_1.innerHTML=`${resolved.current.temp_c}&deg;C`;
        let time_1=document.getElementById(`time`);
        let date=new Date(resolved.location.localtime)
        let cleanTime = date.toLocaleTimeString( 'en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true}
        );
        time_1.innerHTML=cleanTime;
        window.location.href="file:///C:/Users/Faraz/Desktop/frontend/weather.html"
})
.catch((error)=>{
    console.log("Error: ",error);
})
    }

}

window.addEventListener('DOMContentLoaded',f1);
window.addEventListener('DOMContentLoaded',f2);
window.addEventListener('DOMContentLoaded',f3);
