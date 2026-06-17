import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class Dictonary {
    private http = inject(HttpClient);

    public search(word: string) {
        const api = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
        return this.http.get(api);
    }
}
