admin=!!(S&&S.admin);
(async()=>{try{await refreshS();if(S){await loadProfile()}if(await pull()||S)render()}catch(e){}})();

checkUpdate();
