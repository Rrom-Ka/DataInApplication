//валидация входа
export async function validateResponse(response: Response): Promise<Response> {
    (response: { json: () => any; }) => response.json()
    if (!response.ok) {
        throw new Error(await response.text())
    }
    return response;
}