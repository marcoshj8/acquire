require("dotenv").config();

const alias = process.env.ALIAS;
const fetchKunna = require('../services/fetchKunna');
const saveData = require('../services/acquireMongoDB');

async function health(req, res) {
    res.status(200).json(
        {
            status: "ok",
            service: "acquire"
        }
    )
}

async function fetch(req, res) {
    const Today = new Date(); 
    var TimeEnd = new Date(Today); 

    if (TimeEnd.getHours() < 23) {
        TimeEnd.setDate(TimeEnd.getDate() - 1); 
    }

    var TimeStart = new Date(TimeEnd); 
    TimeStart.setDate(TimeEnd.getDate() - 3); 
    

    const KunnaData = await fetchKunna(TimeStart, TimeEnd);

    var features = Array();
    var dailyValues = Array();
    var daysUsed = Array();

    for (var i = 0; i<KunnaData.values.length; i++){

        features.push(KunnaData.values[i][2]);

        dailyValues.push(KunnaData.values[i][2]);

        daysUsed.push(KunnaData.values[i][0].slice(0,10));

    }

    features.push(Today.getHours());
    features.push(Today.getDay());
    features.push(Today.getMonth()+1);
    features.push(Today.getDate());


    const data = await saveData.guardarMongo({
        features: features,
        featureCount: features.length,
        scalerVersion: "v1",
        createdAt: Today,
        targetDate: TimeEnd,
        dailyValues: dailyValues,
        kunnaMeta: {
          alias: alias,
          name: "1d",
          daysUsed: daysUsed
        },
        fetchMeta: {
          timeStart: TimeStart,
          timeEnd: TimeEnd
        },
        source: "acquire"
    });
    

    res.status(201).json(
        {
            dataId: data.id,
            features: features,
            featureCount: features.length,
            scalerVersion: "v1",
            createdAt: Today
        }
    )
}

module.exports = {health, fetch}