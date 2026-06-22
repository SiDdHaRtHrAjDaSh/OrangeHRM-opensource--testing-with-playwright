// utils/apiHelper.ts
import { APIRequestContext } from '@playwright/test';
import { faker } from '@faker-js/faker';

const BASE_URL = 'https://opensource-demo.orangehrmlive.com/web/index.php';

// ---- Interfaces ----
export interface CreateUserPayload {
  username: string;
  password: string;
  empNumber: number;
  userRoleId: number;
  status: boolean;
}

export interface CreatedUser {
  id: number;
  userName: string;
  status: boolean;
  userRole: { id: number; name: string };
  employee: { empNumber: number; firstName: string; lastName: string };
}

export interface UserData {
  username: string;
  password: string;
  confirmPassword: string;
}

// ---- Auth ----
async function authenticate(request: APIRequestContext): Promise<void> {
  const loginPage = await request.get(`${BASE_URL}/auth/login`);
  const html = await loginPage.text();
  const token = html.match(/name="_token"\s+value="([^"]+)"/)?.[1];

  await request.post(`${BASE_URL}/auth/validate`, {
    form: {
      _token: token,
      username: 'Admin',
      password: 'admin123',
    }
  });
}

// ---- User Helpers ----
export async function createUser(
  request: APIRequestContext,
  username?: string,
  password?: string,
  empNumber?: number,
  userRoleId?: number,
  status?: boolean,
  overrides: Partial<CreateUserPayload> = {}
): Promise<CreatedUser> {
  await authenticate(request);

  const payload: CreateUserPayload = {
    username: username || faker.internet.username(),
    password: password || 'Test@1234',
    empNumber: empNumber || 1,
    userRoleId: userRoleId || 2,   // ESS by default
    status: status || true,
    ...overrides,    // override any field as needed
  };

  const response = await request.post(`${BASE_URL}/api/v2/admin/users`, {
    data: payload,
  });

  const body = await response.json();
  console.log(response.status(), body);
  return body.data;
}


export async function deleteUser(
  request: APIRequestContext,
  userId: number
): Promise<void> {
  await authenticate(request);

  await request.delete(`${BASE_URL}/api/v2/admin/users`, {
    data: { ids: [userId] },
  });
}
