## Currency API

Currency API is a free, open-source exchange-rate API covering 217 currencies from 4 central banks and other official sources. Rates are updated daily.

### Providers (Banks):
- Banca d'Italia BDI (1999 – present)
- European Central Bank ECB (1999 – present)
- Banca Națională a României (2005 – present)
- Bank for International Settlements (1900 – present)

## How it works (Schema):

        [  Bank Feeds ]
              │ (Daily Cron Job)
              ▼
        [ Database / Memory Cache ] 
              │
              ▼
        [ REST API ]
              │
              ▼
        [ Response ]

## Coverage

* The existing `/v1/currencies` returns all currencies as of the current date.  ✅
* The existing `/v1/currencies?scope=currency` returns the exchange rate for the current date (It is necessary to use the currency encoding according to [ISO 4217](https://www.iban.com/currency-codes) ✅
* 🔜 The existing `/v1/currencies?scope=all` catalogue covers eligible daily sources plus pegged currencies.
* 🔜 While `/v1/currencies?providers=BIS` describes that provider's recognized currencies.
* 🔜 Those currency dates, and the dates in `/v1/providers`, describe publication coverage.

## Deployment

The web version appears at https://openrates.dev/

The public API runs at https://www.api.openrates.dev/. 

## How it looks:

This is a temp view before:

<!-- COUNTDOWN:START -->
⏳ **31 days** left until Feb 1, 2027
<!-- COUNTDOWN:END -->

![](https://i.postimg.cc/mr24KgrH/Screenshot-at-Dec-29-14-25-41.png)

Afterward, it will look like:

![](https://i.postimg.cc/fRz1RgQf/Screenshot-at-Dec-29-14-28-26.png)


If you prefer to host your own instance, you can run the Currency API with Docker.

## Using Docker

The quickest way to get started:

```bash
docker run -d --init -p 8080:8080 vaskocuturilo/currency-service
```
