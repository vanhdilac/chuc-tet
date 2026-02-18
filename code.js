const myText = document.getElementById("myText");
const mySubmit = document.getElementById("mySubmit");

const overlay = document.getElementById("overlay");
const popupMessage = document.getElementById("popupMessage");
const closeBtn = document.getElementById("closeBtn");

let ans;

mySubmit.onclick = function () {

  ans = myText.value.trim();

  let message = "";

  // ✅ Nếu chưa nhập gì
  if (ans === "") {
    message = "Bạn chưa nhập tên của mình kìa =))) Vui lòng nhập tên để nhận lời chúc nhé!";
    popupMessage.textContent = message;
    overlay.classList.add("active");
    return;   // dừng luôn, không random nữa
  }

  // Random lời chúc
  let randomNumber = Math.floor(Math.random() * 8) + 1;

  switch (randomNumber) {
    case 1:
      message = `Chúc ${ans} năm mới an khang thịnh vượng, vạn sự như ý, tỉ sự như mơ!`;
      break;
    case 2:
      message = `Chúc ${ans} một năm mới tràn đầy sức khỏe, bình an và thật nhiều tiếng cười.`;
      break;
    case 3:
      message = `Chúc ${ans} năm mới tài lộc đầy nhà, công việc hanh thông, mọi điều suôn sẻ.`;
      break;
    case 4:
      message = `Chúc ${ans} sang năm mới luôn rạng rỡ như hoa xuân, hạnh phúc và thành công.`;
      break;
    case 5:
      message = `Chúc ${ans} năm mới mạnh mẽ, bứt phá và đạt được mọi mục tiêu đã đặt ra.`;
      break;
    case 6:
      message = `Chúc ${ans} một năm mới bình an trong lòng, vững vàng trong bước đi và may mắn trên mọi hành trình.`;
      break;
    case 7:
      message = `Chúc ${ans} năm mới nhiều niềm vui nhỏ mỗi ngày và những điều tốt đẹp bất ngờ.`;
      break;
    case 8:
      message = `Chúc ${ans} năm mới đủ dũng khí để theo đuổi ước mơ, đủ kiên nhẫn để không bỏ cuộc và đủ may mắn để mọi nỗ lực đều được đền đáp.`;
      break;
    default:
      message = "Chúc mừng năm mới!";
  }

  popupMessage.textContent = message;
  overlay.classList.add("active");
};


// Đóng khi bấm nút
closeBtn.onclick = function () {
  overlay.classList.remove("active");
};

// Đóng khi click ra ngoài
overlay.addEventListener("click", function (e) {
  if (e.target === overlay) {
    overlay.classList.remove("active");
  }
});

// Đóng khi nhấn bất kỳ phím nào
document.addEventListener("keydown", function () {
  if (overlay.classList.contains("active")) {
    overlay.classList.remove("active");
  }
});