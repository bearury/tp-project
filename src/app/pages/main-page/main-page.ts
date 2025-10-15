import {Component, inject, OnInit, signal} from '@angular/core';
import {DxDataGridComponent, DxTemplateDirective} from "devextreme-angular";
import {DxiColumnComponent, DxoFilterRowComponent, DxoSearchPanelComponent} from "devextreme-angular/ui/nested";
import {DataService, ItemData} from '../../services/data.service';
import {Router} from '@angular/router';
import {CellClickEvent} from 'devextreme/ui/data_grid';

@Component({
  selector: 'app-main-page',
    imports: [
        DxDataGridComponent,
        DxTemplateDirective,
        DxiColumnComponent,
        DxoFilterRowComponent,
        DxoSearchPanelComponent
    ],
  templateUrl: './main-page.html',
  styleUrl: './main-page.scss'
})
export class MainPage implements OnInit{

  protected dataItems = signal<ItemData[]>([])
  private router = inject(Router);
  private dataService = inject(DataService);

  ngOnInit() {
    this.dataItems.set(this.dataService.getData());
  }

  protected handleEvent(event: CellClickEvent) {
    if (event.rowType === 'data') {
      this.router.navigate(['item', event.data.projectStoreId]);
    }
  }
}
