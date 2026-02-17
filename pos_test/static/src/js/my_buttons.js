/** @odoo-module **/

import { AlertDialog, ConfirmationDialog } from "@web/core/confirmation_dialog/confirmation_dialog";
import { ControlButtons } from "@point_of_sale/app/screens/product_screen/control_buttons/control_buttons";
import { patch } from "@web/core/utils/patch";
import { _t } from "@web/core/l10n/translation";
import { useService } from "@web/core/utils/hooks"

patch(ControlButtons.prototype, {
    setup() {
       super.setup();
       this.myDialog = useService('dialog');
    },
    onMyButtonWorldClick() {
        console.log('world');
    },
    onMyButtonHelloClick() {
        console.log('Hello');
    },
    onMyButtonClick() {
        console.log('Hello wold');
        /*
        this.myDialog.add(AlertDialog, {
          title: _t("Message title here"),
          body: _t("Hello world from dialog alert")
        });*/
        this.myDialog.add(ConfirmationDialog, {
           body: "are you okay",
           confirmLabel: "yes",
           confirmClass: "btn-danger",
           confirm: () => {
              console.log("yes ia,m okay");
           },
           cancelLabel: "no",
           cancel: () => {
              console.log('no iam not okay :(');
           },
        })
    }
});


