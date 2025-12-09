setInterval(()=>{
    const result=document.querySelector('#timer')
    const currentTime=Date.now();
    const OlympicTime=new Date(2028,6,14).getTime();
    let timer=OlympicTime-currentTime;

    const Day=Math.floor((timer)/(1000*60*60*24));
    timer%=(1000*60*60*24);
    const Hour=Math.floor((timer)/(1000*60*60));
    timer%=(1000*60*60);
    const Min=Math.floor((timer)/(1000*60));
    timer%=(1000*60);
    const Sec=Math.floor((timer)/(1000));
    timer%=(1000);
    result.textContent=` ${Day}:Day ${Hour}:Hour ${Min}:Min ${Sec}:Second`;
    },1000);