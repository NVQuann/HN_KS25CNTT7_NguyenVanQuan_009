const VALID = ["Pop", "Rap", "Ballad", "Rock", "Electronic", "Indie"];

let playlist = [
  {
    id: "S001",
    title: "Shape of You",
    artist: "Ed Sheeran",
    genre: "Pop",
    duration: 233,
  },
  {
    id: "S002",
    title: "See You Again",
    artist: "Wiz Khalifa",
    genre: "Rap",
    duration: 229,
  },
  {
    id: "S003",
    title: "Perfect",
    artist: "Ed Sheeran",
    genre: "Ballad",
    duration: 263,
  },
  {
    id: "S004",
    title: "Sóng gió",
    artist: "J97",
    genre: "Rock",
    duration: 204,
  },
  {
    id: "S005",
    title: "Nơi Này Có Anh",
    artist: "MTP",
    genre: "Electronic",
    duration: 230,
  },
];

const promptVld = (message) => {
  let input;
  while (true) {
    input = prompt(message);
    if (input === null) return null;
    if (input.trim() !== "") return input.trim();
    alert("Dữ liệu không được để trống. Vui lòng nhập lại!");
  }
};

const showPlaylist = (data = playlist) => {
  console.log("PLAYLIST HIỆN TẠI");
  if (data.length === 0) {
    console.log("Playlist trống");
  } else {
    console.table(data);
  }
};

const addSong = () => {
  const id = promptVld("Nhập mã bài hát (ID):");
  if (!id) return;
  if (playlist.some((s) => s.id === id)) {
    return console.error("ID đã tồn tại");
  }

  const title = promptVld("Nhập tên bài hát:");
  if (!title) return;
  const artist = promptVld("Nhập tên nghệ sĩ:");
  if (!artist) return;

  const isDuplicate = playlist.some(
    (s) =>
      s.title.toLowerCase() === title.toLowerCase() &&
      s.artist.toLowerCase() === artist.toLowerCase(),
  );
  if (isDuplicate) {
    return console.error("Bài hát này đã có trong playlist");
  }

  const genre = promptVld(`Nhập thể loại (${VALID.join(", ")}):`);
  if (!genre) return;
  if (!VALID.includes(genre)) {
    return console.error(
      "Thể loại không hợp lệ. Phải là một trong: 'Pop', 'Rap', 'Ballad', 'Rock', 'Electronic', 'Indie'",
    );
  }

  const durationStr = promptVld("Nhập thời lượng (giây):");
  if (!durationStr) return;
  const duration = parseInt(durationStr);
  if (isNaN(duration) || duration <= 0) {
    return console.error("Thời lượng phải là số nguyên và lớn hơn 0");
  }

  playlist.push({ id, title, artist, genre, duration });
  console.log("Đã thêm bài hát");
};

const deleteSong = () => {
  const titleSearch = promptVld("Nhập tên bài hát cần xóa:");
  if (!titleSearch) return;

  const index = playlist.findIndex(
    (s) => s.title.toLowerCase() === titleSearch.toLowerCase(),
  );

  if (index === -1) {
    return console.error("Bài hát không có trong playlist");
  }

  if (
    confirm(
      `Bạn có chắc chắn muốn xóa bài hát "${playlist[index].title}" không?`,
    )
  ) {
    const deletedTitle = playlist[index].title;
    playlist.splice(index, 1);
    console.log("Đã xóa bài hát thành công!");
  } else {
    console.log("Đã hủy thao tác xóa");
  }
};

const updateSong = () => {
  const titleSearch = promptVld("Nhập tên bài hát cần cập nhật:");
  if (!titleSearch) return;

  const song = playlist.find(
    (s) => s.title.toLowerCase() === titleSearch.toLowerCase(),
  );
  if (!song) {
    return console.error("Bài hát không có trong playlist!");
  }

  const newDurationStr = promptVld("Nhập thời lượng mới:");
  const newDuration = parseInt(newDurationStr);
  if (isNaN(newDuration) || newDuration <= 0) {
    return console.error("Thời lượng phải là số nguyên và lớn hơn 0");
  }

  const newGenre = promptVld("Nhập thể loại mới:");
  if (!VALID.includes(newGenre)) {
    return console.error("Thể loại không hợp lệ");
  }

  song.duration = newDuration;
  song.genre = newGenre;
  console.log(`Đã cập nhật bài hát: ${song.title} - ${song.artist}`);
};

const searchSong = () => {
  const type = prompt("1. Tìm theo Title  2. Tìm theo Artist");
  const keyword = promptVld("Nhập từ khóa tìm kiếm:");
  if (!keyword) return;

  if (type === "1") {
    const song = playlist.find(
      (s) => s.title.toLowerCase() === keyword.toLowerCase(),
    );
    if (song) {
      console.log(
        `Bài hát tìm thấy: ${song.title} - ${song.artist}, Thể loại: ${song.genre}, Thời lượng: ${song.duration} giây`,
      );
    } else {
      console.log("Không tìm thấy bài hát nào");
    }
  } else {
    const results = playlist.filter((s) =>
      s.artist.toLowerCase().includes(keyword.toLowerCase()),
    );
    if (results.length > 0) {
      console.log(`Danh sách bài hát của nghệ sĩ ${keyword}:`);
      showPlaylist(results);
    } else {
      console.log(`Không có bài hát nào của nghệ sĩ ${keyword}.`);
    }
  }
};
const filterByGenre = () => {
  const genre = promptVld("Nhập thể loại muốn lọc:");
  if (!genre) return;
  if (!VALID.includes(genre)) {
    return console.error("Thể loại không hợp lệ!");
  }

  const results = playlist.filter((s) => s.genre === genre);
  if (results.length === 0) {
    console.log(`Hiện tại playlist chưa có bài hát thể loại ${genre}.`);
  } else {
    showPlaylist(results);
  }
};

const sortPlaylist = (date = VALID) => {
  const choice = prompt("1. Tăng dần theo duration  2. Giảm dần theo duration");
  const sorted = date.slice().sort((a, b) => {
    return choice === "1" ? a.duration - b.duration : b.duration - a.duration;
  });
  showPlaylist(sorted);
};

let check = true;
while (check) {
  const choice = +prompt(`
            HỆ THỐNG QUẢN LÝ PLAYLIST
            1. Xem playlist
            2. Thêm bài hát
            3. Xóa bài hát
            5. Cập nhật bài hát
            4. Hiển thị danh sách playlist rõ ràng
            6. Tìm bài hát
            7. Lọc bài hát theo thể loại
            8. Tổng thời lượng
            9. Sắp xếp theo thời lượng
            10. Xác định Trend nhạc
            0. Thoát
            `);

  switch (choice) {
    case 1:
      showPlaylist();
      break;
    case 2:
      addSong();
      break;
    case 3:
      deleteSong();
      break;
    case 4:
      showPlaylist();
      break;
    case 5:
      updateSong();
      break;
    case 6:
      searchSong();
      break;
    case 7:
      filterByGenre();
      break;
    case 8:
      break;
    case 9:
      sortPlaylist();
      break;
    case 10:
      break;
    case 0:
      check = false;
      break;
    default:
      if (choice !== null) alert("Lựa chọn không hợp lệ!");
  }
}
