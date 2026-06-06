import { execSync } from 'child_process';

export function query(sql: string) {
  try {
    const result = execSync(`team-db "${sql.replace(/"/g, '\\"')}"`, { encoding: 'utf8' });
    return JSON.parse(result);
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
}

export function escape(val: string) {
    if (val === null || val === undefined) return '';
    return String(val).replace(/'/g, "''");
}

export const db = {
    query,
    escape
};
