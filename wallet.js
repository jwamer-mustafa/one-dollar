
const status = document.getElementById('walletStatus');
const button = document.getElementById('connect');

let app = null;

button.addEventListener('click', async () => {
    button.disabled = true;
    status.textContent = 'Loading / جارٍ التحميل...';

    try {
        if (!app) {
            const { createAppKit } = await import(
                'https://cdn.jsdelivr.net/npm/@reown/appkit@1.8.24/+esm'
            );

            const { EthersAdapter } = await import(
                'https://cdn.jsdelivr.net/npm/@reown/appkit-adapter-ethers@1.8.24/+esm'
            );

            const net = await import(
                'https://cdn.jsdelivr.net/npm/@reown/appkit@1.8.24/networks/+esm'
            );

            app = createAppKit({
                adapters: [new EthersAdapter()],

                networks: [
                    net.bsc,
                    net.mainnet,
                    net.xLayer
                ],

                defaultNetwork: net.bsc,

                projectId: 'fa709e2225d2b05878e705094a0abe61',

                metadata: {
                    name: 'VisualTruth One Dollar Project',
                    description: 'Independent AI filmmaking funding preview',
                    url: 'https://jwamer-mustafa.github.io/one-dollar/',
                    icons: []
                },

                features: {
                    analytics: false,
                    email: false,
                    socials: false
                }
            });

            app.subscribeAccount(account => {
                status.textContent = account.isConnected
                    ? 'Connected / متصل: ' + account.address
                    : 'Not connected / غير متصل';
            });
        }

        status.textContent = 'Choose your wallet / اختر محفظتك';

        await app.open();

    } catch (error) {
        console.error(error);

        status.textContent =
            'Connection unavailable / تعذر الاتصال: ' +
            (error.message || String(error));

    } finally {
        button.disabled = false;
    }
});
