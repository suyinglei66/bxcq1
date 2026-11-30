var Count = {
    f_temp_id: 0,
    temp_type: 0,
    adv_id: 0,   
    adps: '',
    init: function () {
        var self = this;
        self.f_temp_id = f_temp_id;
        self.temp_type = temp_type;
        self.adps = adps;
        setTimeout(function(){
            self.templateViewStatistics();
        },1000);
    },
    templateViewStatistics: function(){
        var self = this;
        var data = {
            f_tempId: self.f_temp_id,
            tempType: self.temp_type,
            advId: self.adv_id,
            tempId: Base.tempId,
            host: Base.host,
            getUrl: Base.getUrl,
            refUrl: Base.refUrl,
            usrOs: Base.usrOs,
            usrBrowser: Base.usrBrowser,
            adps: adps
        };
        var urlObj = {url: '/api/view_count', method: 'GET' };
        Base.ajaxData(urlObj, data, false);
    }

}