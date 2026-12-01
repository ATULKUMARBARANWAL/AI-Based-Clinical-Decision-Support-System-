export function load<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem('cdss:' + key) || 'null') ?? fallback;
  }
  catch {
    return fallback;
  }
}
export function save<T>(key: string, value: T) {
  localStorage.setItem('cdss:' + key, JSON.stringify(value));
}
