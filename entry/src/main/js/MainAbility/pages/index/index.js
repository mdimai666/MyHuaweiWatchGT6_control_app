import fetch from '@system.fetch';

export default {
    data: {
        // Данные компонента (если понадобятся
        title: ''
    },
    onInit() {
        // Инициализация
    },
    sendPost(buttonNumber) {
        console.warn("Dima!!");
        this.title = 'start...';
        let self = this;
        try {

            fetch.fetch({
                url: 'http://192.168.0.6/gt6',
                method: 'POST',
                header: {
                    'Content-Type': 'application/json'
                },
                data: JSON.stringify({
                    cmd: buttonNumber
                }),
                success: function (response) {
                    self.title = 'ok'
                    console.info('Запрос успешно отправлен для кнопки: ' + buttonNumber);

                    setTimeout(()=>{
                        self.title = '';
                    },3000);
                },
                fail: function (data, code) {
                    self.title = ('err:' + code);
                    console.error('Ошибка отправки: ' + data + ', код: ' + code);

                    setTimeout(()=>{
                        self.title = '';
                    },3000);
                }
            });
        }
        catch (err){
            this.title = err.message;
        }

        // this.title += '+';
    }
};
