import { Component } from '@angular/core';
import {MatTabsModule} from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon'

@Component({
  selector: 'app-principal',
  imports: [MatTabsModule, MatIconModule],
  templateUrl: './principal.html',
  styleUrl: './principal.css'
})
export class Principal {

}
