/**
 * API Endpoints для Petstore
 * Всі ендпоінти згруповані по категоріях
 */

import { Env } from '@/libs/Env';

export type Endpoint = {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  operationId: string;
  description?: string;
};

export type PetEndpoints = {
  updatePet: Endpoint;
  addPet: Endpoint;
  findPetsByStatus: Endpoint;
  findPetsByTags: Endpoint;
  getPetById: Endpoint;
  updatePetWithForm: Endpoint;
  deletePet: Endpoint;
  uploadFile: Endpoint;
};

export type StoreEndpoints = {
  getInventory: Endpoint;
  placeOrder: Endpoint;
  getOrderById: Endpoint;
  deleteOrder: Endpoint;
};

export type UserEndpoints = {
  createUser: Endpoint;
  createUsersWithListInput: Endpoint;
  loginUser: Endpoint;
  logoutUser: Endpoint;
  getUserByName: Endpoint;
  updateUser: Endpoint;
  deleteUser: Endpoint;
};

export type EndpointsByCategory = {
  pet: PetEndpoints;
  store: StoreEndpoints;
  user: UserEndpoints;
};

export const API_ENDPOINTS: EndpointsByCategory = {
  pet: {
    updatePet: {
      method: 'PUT',
      path: '/pet',
      operationId: 'updatePet',
      description: 'Update an existing pet by Id',
    },
    addPet: {
      method: 'POST',
      path: '/pet',
      operationId: 'addPet',
      description: 'Add a new pet to the store',
    },
    findPetsByStatus: {
      method: 'GET',
      path: '/pet/findByStatus',
      operationId: 'findPetsByStatus',
      description: 'Finds Pets by status',
    },
    findPetsByTags: {
      method: 'GET',
      path: '/pet/findByTags',
      operationId: 'findPetsByTags',
      description: 'Finds Pets by tags',
    },
    getPetById: {
      method: 'GET',
      path: '/pet/{petId}',
      operationId: 'getPetById',
      description: 'Find pet by ID',
    },
    updatePetWithForm: {
      method: 'POST',
      path: '/pet/{petId}',
      operationId: 'updatePetWithForm',
      description: 'Updates a pet in the store with form data',
    },
    deletePet: {
      method: 'DELETE',
      path: '/pet/{petId}',
      operationId: 'deletePet',
      description: 'Deletes a pet',
    },
    uploadFile: {
      method: 'POST',
      path: '/pet/{petId}/uploadImage',
      operationId: 'uploadFile',
      description: 'Uploads an image',
    },
  },
  store: {
    getInventory: {
      method: 'GET',
      path: '/store/inventory',
      operationId: 'getInventory',
      description: 'Returns pet inventories by status',
    },
    placeOrder: {
      method: 'POST',
      path: '/store/order',
      operationId: 'placeOrder',
      description: 'Place an order for a pet',
    },
    getOrderById: {
      method: 'GET',
      path: '/store/order/{orderId}',
      operationId: 'getOrderById',
      description: 'Find purchase order by ID',
    },
    deleteOrder: {
      method: 'DELETE',
      path: '/store/order/{orderId}',
      operationId: 'deleteOrder',
      description: 'Delete purchase order by identifier',
    },
  },
  user: {
    createUser: {
      method: 'POST',
      path: '/user',
      operationId: 'createUser',
      description: 'Create user',
    },
    createUsersWithListInput: {
      method: 'POST',
      path: '/user/createWithList',
      operationId: 'createUsersWithListInput',
      description: 'Creates list of users with given input array',
    },
    loginUser: {
      method: 'GET',
      path: '/user/login',
      operationId: 'loginUser',
      description: 'Logs user into the system',
    },
    logoutUser: {
      method: 'GET',
      path: '/user/logout',
      operationId: 'logoutUser',
      description: 'Logs out current logged in user session',
    },
    getUserByName: {
      method: 'GET',
      path: '/user/{username}',
      operationId: 'getUserByName',
      description: 'Get user by user name',
    },
    updateUser: {
      method: 'PUT',
      path: '/user/{username}',
      operationId: 'updateUser',
      description: 'Update user resource',
    },
    deleteUser: {
      method: 'DELETE',
      path: '/user/{username}',
      operationId: 'deleteUser',
      description: 'Delete user resource',
    },
  },
};

export const API_BASE_URL = `${Env.BASE_API_URL}${Env.API_URL_POSTFIX}${Env.API_VERSION}`;
