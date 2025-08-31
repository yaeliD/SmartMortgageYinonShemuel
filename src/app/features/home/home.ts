import { Component } from '@angular/core';

import { Hero } from '../../shared/components/hero/hero';
import { Services } from '../../shared/components/services/services';
import { Portfolio } from '../../shared/components/portfolio/portfolio';
import { Testimonials } from '../../shared/components/testimonials/testimonials';
import { Contact } from '../../shared/components/contact/contact';
import { Footer } from '../../shared/components/footer/footer';
import { Header } from '../../shared/components/header/header';

@Component({
  selector: 'app-home',
  imports: [
    Header,
    Hero,
    Services,
    Portfolio,
    Testimonials,
    Contact,
    Footer
  ],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home {

}
