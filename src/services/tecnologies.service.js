const TecnologiesService = () => {
    const list = () => {
        return {
            "languages": [
                {
                    "name": "HTML",
                    "version": 5,
                    "supported": true,
                    "type": "static",
                    "buildable": false
                },
                {
                    "name": "ReactJS",
                    "version": 16,
                    "supported": true,
                    "type": "static",
                    "buildable": false
                },
                {
                    "name": "AngularJS",
                    "version": 7,
                    "supported": true,
                    "type": "static",
                    "buildable": false
                }
            ],
            "databases": [],
            "cache": []
        }
    }

    return {
        list,
    }
}

module.exports = TecnologiesService;
