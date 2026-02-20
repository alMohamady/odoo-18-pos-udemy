/** @odoo-module **/

import { AlertDialog, ConfirmationDialog } from "@web/core/confirmation_dialog/confirmation_dialog";
import { WarningDialog } from "@web/core/errors/error_dialogs";

import { TextInputPopup } from "@point_of_sale/app/utils/input_popups/text_input_popup"
import { NumberPopup } from "@point_of_sale/app/utils/input_popups/number_popup"

import { ControlButtons } from "@point_of_sale/app/screens/product_screen/control_buttons/control_buttons";
import { patch } from "@web/core/utils/patch";
import { _t } from "@web/core/l10n/translation";
import { useService } from "@web/core/utils/hooks"

import { FormViewDialog } from "@web/views/view_dialogs/form_view_dialog"

import { InfoPopup } from "@pos_test/js/info_popup";
import { makeAwaitable } from "@point_of_sale/app/store/make_awaitable_dialog";


import { usePos } from "@point_of_sale/app/store/pos_hook";


patch(ControlButtons.prototype, {
    setup() {
       super.setup();
       this.myDialog = useService('dialog');
       this.myNotification = useService("notification");
       this.my_pos = usePos();
    },
    onMyButtonWorldClick() {
        console.log('world');
    },
    onMyButtonHelloClick() {
        console.log('Hello');
        const order = this.my_pos.get_order();

        if (!order) return;

        const lines = order.get_orderlines();

        lines.forEach(line => {
           console.log('my line =', line);
           order.removeOrderline(line);
        });
    },
    onMyButtonClick() {
        console.log('Hello wold');
        /*this.myDialog.add(ConfirmationDialog, {
           body: "are you okay",
           confirmLabel: "yes",
           confirmClass: "btn-danger",
           confirm: () => {
              console.log("yes ia,m okay");
              this.myDialog.add(AlertDialog, {
                  title: _t("Message title here"),
                  body: _t("Hello world from dialog alert")
              });
           },
           cancelLabel: "no",
           cancel: () => {
              console.log('no iam not okay :(');
              this.myDialog.add(WarningDialog, {
                  title: "so you are not okay",
                  message: "close the system and go",
              });
           },
        })*/

        /*
        this.myDialog.add(TextInputPopup, {
            title: "Enter you number",
            placeholder: "my-number",
            getPayload: (number) => {
                console.log('my number is =>', number);
            },
        });*/

        /*
        this.myDialog.add(NumberPopup, {
            title: "Enter you number",
            startingValue: 100,
            getPayload: (number) => {
                console.log('my number is =>', number);
            },
        }); */

        /*
        this.myDialog.add(FormViewDialog, {
            resModel: "res.partner",
            resId: 1,
            onRecordSaved: async (record) => {
                  this.action.doAction({
                      type: "ir.actions.act_window_close"
                  });
            }
        });*/


        // type: warning, info, danger
        /*this.myNotification.add("Hello world" , {
           type: "warning",
        });*/

        /*
        const payload = await makeAwaitable(this.dialog, InfoPopup, {
           title: "custom popup",
        });
        if (payload) {
            console.log("payload =>", payload);
        }*/

        const order = this.pos.get_order();
        this.myDialog.add(InfoPopup, {
        
            order: order,
            getPayload: (payload) => {
                console.log('my payload is =>', payload);
            },
        });

    }
});


