# -*- coding: utf-8 -*-
{
    'name': "pos_test",
    'summary': "Short (1 phrase/line) summary of the module's purpose",
    'description': """
        Long description of module's purpose
    """,
    'author': "My Company",
    'website': "https://www.yourcompany.com",
    'category': 'Uncategorized',
    'version': '0.1',
    'depends': ['base', 'point_of_sale'],
    'data': [
        # 'security/ir.model.access.csv',
        'views/views.xml',
        'views/templates.xml',
    ],
    'assets': {
        'point_of_sale._assets_pos': [
           'pos_test/static/src/js/my_buttons.js',
           'pos_test/static/src/js/info_popup.js',
           'pos_test/static/src/js/order_line.js',
           'pos_test/static/src/xml/my_button.xml',
           'pos_test/static/src/xml/info_popup.xml',
           'pos_test/static/src/xml/Orderline.xml',
        ]
    }
}

