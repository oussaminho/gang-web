function toggleMenu() {
    const nav = document.querySelector('.nav-links');
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
}

document.getElementById("gangForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    const content = `**New Grove Street Application**\nName: ${data.get('name')}\nAge: ${data.get('age')}\nDiscord: ${data.get('discord')}\nReason: ${data.get('reason')}`;
    
    await fetch("https://discord.com/api/webhooks/1442186457824493742/hOltzzO-6-s055ylQJkWea077xUB1fvXlw4WaoQVKP7zWNwPb87TfZWxJnTU8TrNtG9D", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({content})
    });
    alert("Your Grove Street application has been submitted!");
    form.reset();
});
