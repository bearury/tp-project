import {Component, inject, OnInit, signal} from '@angular/core';
import {DataService, ItemData} from '../../services/data.service';
import {ActivatedRoute, Router} from '@angular/router';
import {Location} from '@angular/common';
import {DxButtonComponent} from 'devextreme-angular';

@Component({
  selector: 'app-details-page',
  imports: [
    DxButtonComponent
  ],
  templateUrl: './details-page.html',
  styleUrl: './details-page.scss'
})
export class DetailsPage implements OnInit {
  protected itemData = signal<ItemData | null>(null)
  private activatedRoute = inject(ActivatedRoute);
  private dataService = inject(DataService);
  private location = inject(Location);
  private router = inject(Router);


  ngOnInit() {
    const id = this.activatedRoute.snapshot.paramMap.get('id')
    if (id) {
      const item = this.dataService.getDataByProjectStoreId(Number(id))
      if (item) {
        this.itemData.set(item)
      }
    }
  }

  backClicked() {
    this.location.back();
  }

  goToMainPage() {
    this.router.navigate(['/']);
  }
}
