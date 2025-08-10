window.onload = function() {
  let laughSound = document.getElementById("laugh-sound");

  setTimeout(function() {
    laughSound.play();
    document.body.innerHTML = `
      <div style="text-align:center;">
        <img src="laugh-face.png" alt="😂" style="width:300px;">
        <h1 style="color:green;">😂 مقلب يا ذكي!</h1>
      </div>
    `;
  }, 3000);
};
