// API Book
const apiBase = "http://localhost:3000"

export const getBuku = async (page = 1, limit = 5) => {
    const res = await fetch(`${apiBase}/api/buku?page=${page}&limit=${limit}`);
    return res.json();
};

export const addBuku = async (data) => {
    const res = await fetch(`${apiBase}/api/add-buku`, {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(data)
    })
    return res.json()
}

export const updateBuku = async (data) => {
    const res = await fetch(`${apiBase}/api/update-buku`, {
        method: "PUT",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(data)
    })
    return res.json()
}

export const deleteBuku = async (id_buku) => {
    const res = await fetch(`${apiBase}/api/delete-buku`, {
        method: "DELETE",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify({ id_buku })
    })
    
    if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`)
    }
    
    return res.json()
}

// API Category

export const getKategori = async (page = 1, limit = 5) => {
    const res = await fetch(`${apiBase}/api/kategori?page=${page}&limit=${limit}`)
    return res.json()
}

export const addKategori = async (data) => {
    const res = await fetch(`${apiBase}/api/add-kategori`, {
        method: "POST",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify(data)
    })

    return res.json()
}

export const updateKategori = async (data) => {
    const res = await fetch(`${apiBase}/api/update-kategori`, {
        method: "PUT",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify(data)
    })

    return res.json()
}

export const deleteKategori = async (id_kategori) => {
    const res = await fetch(`${apiBase}/api/delete-kategori`, {
        method: "DELETE",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify({id_kategori})
    })

    return res.json()
}