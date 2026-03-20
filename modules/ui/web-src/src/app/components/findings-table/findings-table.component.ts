import { Component, OnDestroy, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { OmniBarService } from '../../services/omnibar.service';

@Component({
    selector: 'ui-findings-table',
    templateUrl: './findings-table.component.html',
    styleUrls: ['./findings-table.component.scss']
})
export class FindingsTableComponent implements OnInit, OnDestroy {
    findings: any[] = [];
    severity: string = 'all';
    source: string = 'all';
    geotaggedOnly: boolean = false;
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

    filteredFindings() {
        return this.findings.filter(item => {
            if (this.severity !== 'all' && item.severity !== this.severity) {
                return false;
            }
            if (this.source !== 'all' && item.source !== this.source) {
                return false;
            }
            if (this.geotaggedOnly && !item.location) {
                return false;
            }
            return true;
        });
    }

    private update(session) {
        const source = session && session.findings;
        if (source && Array.isArray(source.items)) {
            this.findings = source.items;
            return;
        }
        if (Array.isArray(source)) {
            this.findings = source;
            return;
        }
        this.findings = [];
    }
}
