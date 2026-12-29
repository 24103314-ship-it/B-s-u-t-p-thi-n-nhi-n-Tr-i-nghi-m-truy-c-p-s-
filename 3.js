const DEFAULT_TEXT = "Di chuột qua hoặc chọn một hình ảnh bên dưới để hiển thị tại đây.";

function upDate(previewPic) {
  console.log("Kích hoạt upDate cho:", previewPic.alt);
  const displayDiv = document.getElementById("image");
  const caption = document.getElementById("image-caption");

  displayDiv.style.backgroundImage = `url("${previewPic.src}")`;
  caption.textContent = previewPic.alt;
  displayDiv.setAttribute("aria-label", previewPic.alt);
}

function unDo() {
  console.log("Kích hoạt unDo");
  const displayDiv = document.getElementById("image");
  const caption = document.getElementById("image-caption");

  displayDiv.style.backgroundImage = "none";
  caption.textContent = DEFAULT_TEXT;
  displayDiv.setAttribute("aria-label", DEFAULT_TEXT);
}

function addTabFocus() {
  console.log("Sự kiện onload đã kích hoạt: đang thêm thuộc tính tabindex cho ảnh.");
  const images = document.querySelectorAll(".preview");

  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
    console.log(`Đã thêm tabindex="0" cho ảnh thứ ${i + 1}`);
  }
}

function initGallery() {
  addTabFocus();
}