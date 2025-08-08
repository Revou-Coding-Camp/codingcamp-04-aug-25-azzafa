//maaf ya kak banyak catatan kaki. supaya aku lebih faham dan inget aja apa yang aku bikin, hehehe....
//data task yang akan ditambahkan nanti bakalan disimpan dalam tasklist
let taskList = [];

function validateForm() {
    //taskInput sama dateInput bakalan nampung data yang di tambahsam user
    //document.getElemetById itu untuk ngambil elemen yang ada di HTML dengan manggil si task-input dan date-input yang juga ada di file index.html.
    const taskInput = document.getElementById('task-input').value.trim();
    const dateInput = document.getElementById('date-input').value;

    // Check jika user telah mmengisi task dan date
    if (taskInput === '' || dateInput === '') {
        alert('Mohon task dan tanggal diisi!!')
    } else {
        addTask(taskInput, dateInput);
        // Setelah task ditambahkan, kita reset inputnya
        //Jadi setelah user menambahkan task, inputnya akan di reset kembali ke kosong
        document.getElementById('task-input').value = '';
        document.getElementById('date-input').value = '';
    }
}

function addTask(task, date){
    //taskItem ini bakalan nampung si task sama date yang di isi uuser
    const taskItem = {
        task: task,
        date: date
    }
    //data yang di tambah di upload pake push ke dalam tasklistnya.
    taskList.push(taskItem);
    //si displayTask ini buat nampilin task dan date yang udah di input user
    displayTasks();
}

function displayTasks(tasks = taskList) {
    //untuk menampilkan data yang di input didalam tabel task dengan manggil si task-list-body yang ada di index.html pake document.getElementById
    const tbody = document.getElementById('task-list-body');
    //innerHTML ini gunanya biar data yang di tambahkan ngga numpuk pas di tampilin di dalam tabel list
    tbody.innerHTML = '';

    if (tasks.length === 0) {
        //jika taskListnya kosong, maka akan menampilkan pesan bahwa tidak ada task
        tbody.innerHTML = `<tr><td colspan='3' class="text-center text-gray-500 py-4">List Kosong!!</td></tr>`
        return;
    }

    //loop data pada taskList dan buat list itemnya
    tasks.forEach((item, index) => {
        tbody.innerHTML += `
            <tr>
                <td class="text-white py-2">${item.task}</td>
                <td class="text-white py-2">${item.date}</td>
                <td>
                    <button onclick="deleteSingleTask(${index});" class="bg-red-500 text-white rounded-lg font-bold py-1 px-3 hover:bg-red-600 transition duration-200">Delete</button>
                </td>
            </tr>
        `
    })
}

function filterTasksByDate() {
    //fungsi ini buat nampilin task yang di filter berdasarkan tanggal
    const filterDate = document.getElementById('filter-date').value;
    //karena yang kita filter data task, jadi kita perlu panggil task -list
    const tbody = document.getElementById('task-list-body');
    tbody.innerHTML = ''; // supaya datanya ngga nuumpuk kita pakai innerHTML

    //ini untuk ngatur, jika data yang bisa di filter ngga ada, data task bakalan ditampilin semua
    if (filterDate === '') {
        displayTasks();
        return;
    }

    //disini baru kita filter data task sesuai sama tanggal
    const filteredTasks = taskList.filter(item => item.date === filterDate);
    displayTasks(filteredTasks);

    if (filteredTasks.length === 0) {
        //jika data yang di filter tidak ada, maka akan menampilkan pesan bahwa tidak ada task
        tbody.innerHTML = `<tr><td colspan='3' class="text-center text-gray-500 py-4">Tidak ada task pada tanggal ini!!</td></tr>`;
    }

}

function deleteTask() {
    //fungsi ini buat ngapus semua task yang ada di taskList
    taskList = [];
    displayTasks();
    alert('Hapus semua tasks?');
}

function deleteSingleTask(index) {
    taskList.splice(index, 1);
    displayTasks();
}

function editTask(index) {
    //fungsi ini buat ngedit task yang ada di taskList
    const taskItem = taskList[index];
    document.getElementById('task-input').value = taskItem.task;
    document.getElementById('date-input').value = taskItem.date;

    // Setelah mengedit, kita hapus task yang lama
    deleteSingleTask(index);
}