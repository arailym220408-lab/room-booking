export function searchRooms(rooms, query) {
  const normalizedQuery = String(query).trim().toLowerCase();

  return rooms.filter(room =>
    String(room.name).toLowerCase().includes(normalizedQuery) ||
    String(room.id).toLowerCase().includes(normalizedQuery)
  );
}

export function filterByCapacity(rooms, minCapacity) {
  return rooms.filter(room => room.capacity >= minCapacity);
}
