/** @odoo-module **/

import { ControlButtons } from "@point_of_sale/app/screens/product_screen/control_buttons/control_buttons";
import { patch } from "@web/core/utils/patch";

patch(ControlButtons.prototype, {
    onMyButtonWorldClick() {
        console.log('world');
    },
    onMyButtonHelloClick() {
        console.log('Hello');
    },
    onMyButtonClick() {
        console.log('Hello wold');
    }
});


