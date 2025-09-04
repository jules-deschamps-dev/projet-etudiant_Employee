/**
 Envoi une requète GET à l'api
 * @param endpoint
 */
export const fetchDataFromApi = async <T>(
  endpoint: string
): Promise<T> => {
  const url = `http://localhost:5042/api/${endpoint}`;
  const response = await fetch(url);

  if (!response.ok) throw new Error('error');

  const result = await response.json();
  return result as T;
};

/**
 * Envoi une requète POST à l'api
 * @param endpoint
 * @param entity
 * @param id
 */
export const postDataToApi = async <TRequest, TResponse>(
  endpoint: string,
  entity: TRequest,
  id: number | null,
): Promise<TResponse> => {
  if (id) endpoint +=  "/" + id + "/";
  console.log(entity)
  const response = await fetch(`http://localhost:5042/api/${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entity),
  });

  console.log(response);
  if (!response.ok) throw new Error('error');

  const result = await response.json();
  return result as TResponse;
};



/**
 * Envoi une requète DELETE à l'api
 * @param endpoint
 * @param id
 */
export const deleteDataFromApi = async (
  endpoint: string,
  id: number
): Promise<void> => {
  const url = `http://localhost:5042/api/${endpoint}/${id}/`;
  console.log("DELETE", url);

  const response = await fetch(url, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
  });

  console.log(response);
  if (!response.ok) {
    throw new Error(`Delete failed: ${response.status} ${response.statusText}`);
  }
};
