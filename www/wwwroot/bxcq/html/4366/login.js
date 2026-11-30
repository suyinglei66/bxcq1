function clickLogin() {
    let uid = document.getElementById("uId").value;
    let serverId = document.getElementById("serverId").value;
    if (!uid) {
        alert("角色ID不能为空！");
        return;
    }
    if (!serverId) {
        alert("区服信息不能为空！");
        return;
    }
    window.location.replace("index.html?uid="+uid+"&server="+serverId);
}