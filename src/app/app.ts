import { Component } from '@angular/core';
import { Favorites } from '../features/favorites/favorites';
import { Footer } from '../features/footer/footer';
import { RecentSearch } from '../features/recent-search/recent-search';
import { Search } from '../features/search/search';
import { SideNav } from '../features/side-nav/side-nav';
import { RouterOutlet } from "../../node_modules/@angular/router/types/_router_module-chunk";

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [SideNav, Search, RecentSearch, Favorites, Footer, RouterOutlet],
})
export class App {}
