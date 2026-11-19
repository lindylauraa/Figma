const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');

searchForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const keyword = searchInput.value.trim();
  if (keyword) {
    alert(`Mencari: "${keyword}"`);
  }
});