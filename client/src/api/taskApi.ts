
const BASE_URL = "https://focusflow-pkt8.onrender.com/api/tasks";

function getAuthHeaders() {
    const token = sessionStorage.getItem("token");

    return {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
    };
}

async function handleResponse(response: Response) {
    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || `Request failed: ${response.status}`
        );
    }

    return data;
}

export async function getTasks() {
    const response = await fetch(BASE_URL, {
        headers: getAuthHeaders()
    });

    return handleResponse(response);
}

export async function createTask(task: any) {
    const response = await fetch(BASE_URL, {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify(task)
    });

    return handleResponse(response);
}

export async function updateTask(id: number, task: any) {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify(task)
    });

    return handleResponse(response);
}

export async function deleteTask(id: number) {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders()
    });

    return handleResponse(response);
}

export async function completeTask(id: number) {
    const response = await fetch(`${BASE_URL}/${id}/complete`, {
        method: "PATCH",
        headers: getAuthHeaders()
    });

    return handleResponse(response);
}
