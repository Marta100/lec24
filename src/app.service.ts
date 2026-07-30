import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getWishlistByLang(lang: string) {
    const wishlist = {
      ge: ['ახალი მანქანა', 'მოგზაურობა', 'წიგნი'],
      en: ['New car', 'Travel', 'Book'],
      ru: ['Новая машина', 'Путешествие', 'Книга'],
      ger: ['Neues Auto', 'Reise', 'Buch'],
      fr: ['Nouvelle voiture', 'Voyage', 'Livre'],
      it: ['Nuova auto', 'Viaggio', 'Libro'],
    };

    return wishlist[lang];
  }
}