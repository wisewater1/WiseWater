import { Component, OnDestroy, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { OmniBarService } from '../../services/omnibar.service';

@Component({
    selector: 'ui-bluetooth-dashboard',
    templateUrl: './bluetooth-dashboard.component.html',
    styleUrls: ['./bluetooth-dashboard.component.scss']
})
export class BluetoothDashboardComponent implements OnInit, OnDestroy {
    bluetooth: any = {};
    subscription: any;

    constructor(public api: ApiService, public omnibar: OmniBarService) {
        this.update(this.api.session);
    }

    ngOnInit() {
        this.subscription = this.api.onNewData.subscribe(session => {
            this.update(session);
        });
    }

    ngOnDestroy() {
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
    }

    run(command: string) {
        this.api.cmd(command);
    }

    private update(session) {
        this.bluetooth = (session && session.bluetooth) || {
            backend: {},
            controllers: [],
            br_devices: [],
            le_devices: [],
            gatt_profiles: [],
            android_captures: [],
            sniffers: [],
            plugins: []
        };
    }
}
