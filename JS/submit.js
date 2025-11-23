const form = document.getElementById('productForm');
const preview = document.getElementById('preview');
const fileInput = document.getElementById('product_image');

fileInput.addEventListener('change', ()=>{
  const f = fileInput.files[0];
  if(!f) return preview.style.display='none';
  const url = URL.createObjectURL(f);
  preview.src = url; preview.style.display='block';
});
