sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/bmi/zbmubomupload/test/integration/pages/XLHeadList",
	"com/bmi/zbmubomupload/test/integration/pages/XLHeadObjectPage"
], function (JourneyRunner, XLHeadList, XLHeadObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/bmi/zbmubomupload') + '/test/flp.html#app-preview',
        pages: {
			onTheXLHeadList: XLHeadList,
			onTheXLHeadObjectPage: XLHeadObjectPage
        },
        async: true
    });

    return runner;
});

