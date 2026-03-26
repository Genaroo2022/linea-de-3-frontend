const BASE_URL = "https://www.turnify.com.ar";
const HEADERS = {
  "x-barbershop-slug": "linea-de-3",
  "Content-Type": "application/json",
};

export async function fetchServices() {
  const res = await fetch(`${BASE_URL}/api/public/services`, { headers: HEADERS });
  if (!res.ok) throw new Error("Failed to fetch services");
  return res.json();
}

export async function fetchBarbers() {
  const res = await fetch(`${BASE_URL}/api/public/barbers`, { headers: HEADERS });
  if (!res.ok) throw new Error("Failed to fetch barbers");
  return res.json();
}

export async function fetchGallery() {
  const res = await fetch(`${BASE_URL}/api/public/gallery`, { headers: HEADERS });
  if (!res.ok) throw new Error("Failed to fetch gallery");
  return res.json();
}

export async function fetchOccupied() {
  const res = await fetch(`${BASE_URL}/api/public/appointments/occupied`, { headers: HEADERS });
  if (!res.ok) throw new Error("Failed to fetch occupied");
  return res.json();
}

export async function createAppointment(data) {
  const res = await fetch(`${BASE_URL}/api/public/appointments`, {
    method: "POST",
    headers: HEADERS,
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create appointment");
  return res.json();
}