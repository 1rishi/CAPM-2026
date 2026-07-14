sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"fioricapmui/test/integration/pages/BooksSetList",
	"fioricapmui/test/integration/pages/BooksSetObjectPage",
	"fioricapmui/test/integration/pages/ChaptersSetObjectPage"
], function (JourneyRunner, BooksSetList, BooksSetObjectPage, ChaptersSetObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('fioricapmui') + '/test/flpSandbox.html#fioricapmui-tile',
        pages: {
			onTheBooksSetList: BooksSetList,
			onTheBooksSetObjectPage: BooksSetObjectPage,
			onTheChaptersSetObjectPage: ChaptersSetObjectPage
        },
        async: true
    });

    return runner;
});

