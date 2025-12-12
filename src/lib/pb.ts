// src/lib/pb.ts
import PocketBase from 'pocketbase';

// Geliştirme ortamı için (Production'da env değişkeni kullanılır)
export const pb = new PocketBase('http://127.0.0.1:8090');

// Kullanıcı oturumu değiştikçe cookie/store güncellemesi gerekirse buraya ekleyeceğiz.