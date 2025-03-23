'use strict';

customElements.define('compodoc-menu', class extends HTMLElement {
    constructor() {
        super();
        this.isNormalMode = this.getAttribute('mode') === 'normal';
    }

    connectedCallback() {
        this.render(this.isNormalMode);
    }

    render(isNormalMode) {
        let tp = lithtml.html(`
        <nav>
            <ul class="list">
                <li class="title">
                    <a href="index.html" data-type="index-link">api documentation</a>
                </li>

                <li class="divider"></li>
                ${ isNormalMode ? `<div id="book-search-input" role="search"><input type="text" placeholder="Type to search"></div>` : '' }
                <li class="chapter">
                    <a data-type="chapter-link" href="index.html"><span class="icon ion-ios-home"></span>Getting started</a>
                    <ul class="links">
                        <li class="link">
                            <a href="overview.html" data-type="chapter-link">
                                <span class="icon ion-ios-keypad"></span>Overview
                            </a>
                        </li>
                        <li class="link">
                            <a href="index.html" data-type="chapter-link">
                                <span class="icon ion-ios-paper"></span>README
                            </a>
                        </li>
                                <li class="link">
                                    <a href="dependencies.html" data-type="chapter-link">
                                        <span class="icon ion-ios-list"></span>Dependencies
                                    </a>
                                </li>
                                <li class="link">
                                    <a href="properties.html" data-type="chapter-link">
                                        <span class="icon ion-ios-apps"></span>Properties
                                    </a>
                                </li>
                    </ul>
                </li>
                    <li class="chapter modules">
                        <a data-type="chapter-link" href="modules.html">
                            <div class="menu-toggler linked" data-bs-toggle="collapse" ${ isNormalMode ?
                                'data-bs-target="#modules-links"' : 'data-bs-target="#xs-modules-links"' }>
                                <span class="icon ion-ios-archive"></span>
                                <span class="link-name">Modules</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                        </a>
                        <ul class="links collapse " ${ isNormalMode ? 'id="modules-links"' : 'id="xs-modules-links"' }>
                            <li class="link">
                                <a href="modules/AdminsModule.html" data-type="entity-link" >AdminsModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/AppModule.html" data-type="entity-link" >AppModule</a>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AppModule-27b5dc17af2e09dd1babf4d77b9edc6e43c44fec75b53057dabc184d75e283d759347e2466d6442a16900afe1f9ccbc2905553f84026526627b98701fb644b3a"' : 'data-bs-target="#xs-injectables-links-module-AppModule-27b5dc17af2e09dd1babf4d77b9edc6e43c44fec75b53057dabc184d75e283d759347e2466d6442a16900afe1f9ccbc2905553f84026526627b98701fb644b3a"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AppModule-27b5dc17af2e09dd1babf4d77b9edc6e43c44fec75b53057dabc184d75e283d759347e2466d6442a16900afe1f9ccbc2905553f84026526627b98701fb644b3a"' :
                                        'id="xs-injectables-links-module-AppModule-27b5dc17af2e09dd1babf4d77b9edc6e43c44fec75b53057dabc184d75e283d759347e2466d6442a16900afe1f9ccbc2905553f84026526627b98701fb644b3a"' }>
                                        <li class="link">
                                            <a href="injectables/AppService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/PinoLoggerService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PinoLoggerService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/AuthModule.html" data-type="entity-link" >AuthModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AuthModule-60a8d39c2dd3a219099ac36f03933f65916720fd431339af494d7c4276028265189b8407a4295eec0e67be64a2aaee64a37592e8e508e64281b79ce070251004"' : 'data-bs-target="#xs-controllers-links-module-AuthModule-60a8d39c2dd3a219099ac36f03933f65916720fd431339af494d7c4276028265189b8407a4295eec0e67be64a2aaee64a37592e8e508e64281b79ce070251004"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AuthModule-60a8d39c2dd3a219099ac36f03933f65916720fd431339af494d7c4276028265189b8407a4295eec0e67be64a2aaee64a37592e8e508e64281b79ce070251004"' :
                                            'id="xs-controllers-links-module-AuthModule-60a8d39c2dd3a219099ac36f03933f65916720fd431339af494d7c4276028265189b8407a4295eec0e67be64a2aaee64a37592e8e508e64281b79ce070251004"' }>
                                            <li class="link">
                                                <a href="controllers/AuthController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AuthModule-60a8d39c2dd3a219099ac36f03933f65916720fd431339af494d7c4276028265189b8407a4295eec0e67be64a2aaee64a37592e8e508e64281b79ce070251004"' : 'data-bs-target="#xs-injectables-links-module-AuthModule-60a8d39c2dd3a219099ac36f03933f65916720fd431339af494d7c4276028265189b8407a4295eec0e67be64a2aaee64a37592e8e508e64281b79ce070251004"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AuthModule-60a8d39c2dd3a219099ac36f03933f65916720fd431339af494d7c4276028265189b8407a4295eec0e67be64a2aaee64a37592e8e508e64281b79ce070251004"' :
                                        'id="xs-injectables-links-module-AuthModule-60a8d39c2dd3a219099ac36f03933f65916720fd431339af494d7c4276028265189b8407a4295eec0e67be64a2aaee64a37592e8e508e64281b79ce070251004"' }>
                                        <li class="link">
                                            <a href="injectables/AuthService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/EmailVerificationProvider.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >EmailVerificationProvider</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/GenerateTokensProvider.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >GenerateTokensProvider</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/RefreshTokenProvider.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >RefreshTokenProvider</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/SignInProvider.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SignInProvider</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/SignUpProvider.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SignUpProvider</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/AuthorsModule.html" data-type="entity-link" >AuthorsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AuthorsModule-ca4a07b199c1f7e8f5659e9ccdd40aef1f6bd84db8a9b59f8db3d95d10df2efbc3d509481af5e1aff351851bb05d9747d100c241b8c5e0fdfe96df163c7ed9f0"' : 'data-bs-target="#xs-controllers-links-module-AuthorsModule-ca4a07b199c1f7e8f5659e9ccdd40aef1f6bd84db8a9b59f8db3d95d10df2efbc3d509481af5e1aff351851bb05d9747d100c241b8c5e0fdfe96df163c7ed9f0"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AuthorsModule-ca4a07b199c1f7e8f5659e9ccdd40aef1f6bd84db8a9b59f8db3d95d10df2efbc3d509481af5e1aff351851bb05d9747d100c241b8c5e0fdfe96df163c7ed9f0"' :
                                            'id="xs-controllers-links-module-AuthorsModule-ca4a07b199c1f7e8f5659e9ccdd40aef1f6bd84db8a9b59f8db3d95d10df2efbc3d509481af5e1aff351851bb05d9747d100c241b8c5e0fdfe96df163c7ed9f0"' }>
                                            <li class="link">
                                                <a href="controllers/AuthorsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthorsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AuthorsModule-ca4a07b199c1f7e8f5659e9ccdd40aef1f6bd84db8a9b59f8db3d95d10df2efbc3d509481af5e1aff351851bb05d9747d100c241b8c5e0fdfe96df163c7ed9f0"' : 'data-bs-target="#xs-injectables-links-module-AuthorsModule-ca4a07b199c1f7e8f5659e9ccdd40aef1f6bd84db8a9b59f8db3d95d10df2efbc3d509481af5e1aff351851bb05d9747d100c241b8c5e0fdfe96df163c7ed9f0"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AuthorsModule-ca4a07b199c1f7e8f5659e9ccdd40aef1f6bd84db8a9b59f8db3d95d10df2efbc3d509481af5e1aff351851bb05d9747d100c241b8c5e0fdfe96df163c7ed9f0"' :
                                        'id="xs-injectables-links-module-AuthorsModule-ca4a07b199c1f7e8f5659e9ccdd40aef1f6bd84db8a9b59f8db3d95d10df2efbc3d509481af5e1aff351851bb05d9747d100c241b8c5e0fdfe96df163c7ed9f0"' }>
                                        <li class="link">
                                            <a href="injectables/AuthorsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthorsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/BundlesModule.html" data-type="entity-link" >BundlesModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-BundlesModule-6661723debb7f4a258844afa1879cf05df0a7d84e1ef49d0e7a67821274eb24ed5ec1a1d7a6697639fb872113bb25ac67ed379117e4cde7760fefd3d0bf770f1"' : 'data-bs-target="#xs-controllers-links-module-BundlesModule-6661723debb7f4a258844afa1879cf05df0a7d84e1ef49d0e7a67821274eb24ed5ec1a1d7a6697639fb872113bb25ac67ed379117e4cde7760fefd3d0bf770f1"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-BundlesModule-6661723debb7f4a258844afa1879cf05df0a7d84e1ef49d0e7a67821274eb24ed5ec1a1d7a6697639fb872113bb25ac67ed379117e4cde7760fefd3d0bf770f1"' :
                                            'id="xs-controllers-links-module-BundlesModule-6661723debb7f4a258844afa1879cf05df0a7d84e1ef49d0e7a67821274eb24ed5ec1a1d7a6697639fb872113bb25ac67ed379117e4cde7760fefd3d0bf770f1"' }>
                                            <li class="link">
                                                <a href="controllers/BundlesController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BundlesController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-BundlesModule-6661723debb7f4a258844afa1879cf05df0a7d84e1ef49d0e7a67821274eb24ed5ec1a1d7a6697639fb872113bb25ac67ed379117e4cde7760fefd3d0bf770f1"' : 'data-bs-target="#xs-injectables-links-module-BundlesModule-6661723debb7f4a258844afa1879cf05df0a7d84e1ef49d0e7a67821274eb24ed5ec1a1d7a6697639fb872113bb25ac67ed379117e4cde7760fefd3d0bf770f1"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-BundlesModule-6661723debb7f4a258844afa1879cf05df0a7d84e1ef49d0e7a67821274eb24ed5ec1a1d7a6697639fb872113bb25ac67ed379117e4cde7760fefd3d0bf770f1"' :
                                        'id="xs-injectables-links-module-BundlesModule-6661723debb7f4a258844afa1879cf05df0a7d84e1ef49d0e7a67821274eb24ed5ec1a1d7a6697639fb872113bb25ac67ed379117e4cde7760fefd3d0bf770f1"' }>
                                        <li class="link">
                                            <a href="injectables/BundlesService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >BundlesService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/CartsModule.html" data-type="entity-link" >CartsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-CartsModule-cf5e58755a06be057d57ca08e963a530cf7da07f0ef5b91df5189af274b232acce864e837b94b331fc25b01ec72938895b02ad7b7fd4affe70dc3219c7d70a44"' : 'data-bs-target="#xs-controllers-links-module-CartsModule-cf5e58755a06be057d57ca08e963a530cf7da07f0ef5b91df5189af274b232acce864e837b94b331fc25b01ec72938895b02ad7b7fd4affe70dc3219c7d70a44"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-CartsModule-cf5e58755a06be057d57ca08e963a530cf7da07f0ef5b91df5189af274b232acce864e837b94b331fc25b01ec72938895b02ad7b7fd4affe70dc3219c7d70a44"' :
                                            'id="xs-controllers-links-module-CartsModule-cf5e58755a06be057d57ca08e963a530cf7da07f0ef5b91df5189af274b232acce864e837b94b331fc25b01ec72938895b02ad7b7fd4affe70dc3219c7d70a44"' }>
                                            <li class="link">
                                                <a href="controllers/CartsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CartsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-CartsModule-cf5e58755a06be057d57ca08e963a530cf7da07f0ef5b91df5189af274b232acce864e837b94b331fc25b01ec72938895b02ad7b7fd4affe70dc3219c7d70a44"' : 'data-bs-target="#xs-injectables-links-module-CartsModule-cf5e58755a06be057d57ca08e963a530cf7da07f0ef5b91df5189af274b232acce864e837b94b331fc25b01ec72938895b02ad7b7fd4affe70dc3219c7d70a44"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-CartsModule-cf5e58755a06be057d57ca08e963a530cf7da07f0ef5b91df5189af274b232acce864e837b94b331fc25b01ec72938895b02ad7b7fd4affe70dc3219c7d70a44"' :
                                        'id="xs-injectables-links-module-CartsModule-cf5e58755a06be057d57ca08e963a530cf7da07f0ef5b91df5189af274b232acce864e837b94b331fc25b01ec72938895b02ad7b7fd4affe70dc3219c7d70a44"' }>
                                        <li class="link">
                                            <a href="injectables/CartsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CartsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/CategoriesModule.html" data-type="entity-link" >CategoriesModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-CategoriesModule-7e6764eb7a77d37a497451ee3b56ab02f8bfe50e6cb60ac577ee7f4474c2faf5e4067eeb7b9be0ce00bb51f637d1f8dbdf3316d2af9fd8487901b4c0e26ac01e"' : 'data-bs-target="#xs-controllers-links-module-CategoriesModule-7e6764eb7a77d37a497451ee3b56ab02f8bfe50e6cb60ac577ee7f4474c2faf5e4067eeb7b9be0ce00bb51f637d1f8dbdf3316d2af9fd8487901b4c0e26ac01e"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-CategoriesModule-7e6764eb7a77d37a497451ee3b56ab02f8bfe50e6cb60ac577ee7f4474c2faf5e4067eeb7b9be0ce00bb51f637d1f8dbdf3316d2af9fd8487901b4c0e26ac01e"' :
                                            'id="xs-controllers-links-module-CategoriesModule-7e6764eb7a77d37a497451ee3b56ab02f8bfe50e6cb60ac577ee7f4474c2faf5e4067eeb7b9be0ce00bb51f637d1f8dbdf3316d2af9fd8487901b4c0e26ac01e"' }>
                                            <li class="link">
                                                <a href="controllers/CategoriesController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CategoriesController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-CategoriesModule-7e6764eb7a77d37a497451ee3b56ab02f8bfe50e6cb60ac577ee7f4474c2faf5e4067eeb7b9be0ce00bb51f637d1f8dbdf3316d2af9fd8487901b4c0e26ac01e"' : 'data-bs-target="#xs-injectables-links-module-CategoriesModule-7e6764eb7a77d37a497451ee3b56ab02f8bfe50e6cb60ac577ee7f4474c2faf5e4067eeb7b9be0ce00bb51f637d1f8dbdf3316d2af9fd8487901b4c0e26ac01e"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-CategoriesModule-7e6764eb7a77d37a497451ee3b56ab02f8bfe50e6cb60ac577ee7f4474c2faf5e4067eeb7b9be0ce00bb51f637d1f8dbdf3316d2af9fd8487901b4c0e26ac01e"' :
                                        'id="xs-injectables-links-module-CategoriesModule-7e6764eb7a77d37a497451ee3b56ab02f8bfe50e6cb60ac577ee7f4474c2faf5e4067eeb7b9be0ce00bb51f637d1f8dbdf3316d2af9fd8487901b4c0e26ac01e"' }>
                                        <li class="link">
                                            <a href="injectables/CategoriesService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CategoriesService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/CouponsModule.html" data-type="entity-link" >CouponsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-CouponsModule-182cc6939c487eb2a4735fad0f91362788226ae5ff0ebfd9dd842ed9ec682f4b0fe8c861874bcc5b54fe762ed9bfc6703a6aabcdd4030114efe993d4eb3c2e67"' : 'data-bs-target="#xs-controllers-links-module-CouponsModule-182cc6939c487eb2a4735fad0f91362788226ae5ff0ebfd9dd842ed9ec682f4b0fe8c861874bcc5b54fe762ed9bfc6703a6aabcdd4030114efe993d4eb3c2e67"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-CouponsModule-182cc6939c487eb2a4735fad0f91362788226ae5ff0ebfd9dd842ed9ec682f4b0fe8c861874bcc5b54fe762ed9bfc6703a6aabcdd4030114efe993d4eb3c2e67"' :
                                            'id="xs-controllers-links-module-CouponsModule-182cc6939c487eb2a4735fad0f91362788226ae5ff0ebfd9dd842ed9ec682f4b0fe8c861874bcc5b54fe762ed9bfc6703a6aabcdd4030114efe993d4eb3c2e67"' }>
                                            <li class="link">
                                                <a href="controllers/CouponsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CouponsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-CouponsModule-182cc6939c487eb2a4735fad0f91362788226ae5ff0ebfd9dd842ed9ec682f4b0fe8c861874bcc5b54fe762ed9bfc6703a6aabcdd4030114efe993d4eb3c2e67"' : 'data-bs-target="#xs-injectables-links-module-CouponsModule-182cc6939c487eb2a4735fad0f91362788226ae5ff0ebfd9dd842ed9ec682f4b0fe8c861874bcc5b54fe762ed9bfc6703a6aabcdd4030114efe993d4eb3c2e67"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-CouponsModule-182cc6939c487eb2a4735fad0f91362788226ae5ff0ebfd9dd842ed9ec682f4b0fe8c861874bcc5b54fe762ed9bfc6703a6aabcdd4030114efe993d4eb3c2e67"' :
                                        'id="xs-injectables-links-module-CouponsModule-182cc6939c487eb2a4735fad0f91362788226ae5ff0ebfd9dd842ed9ec682f4b0fe8c861874bcc5b54fe762ed9bfc6703a6aabcdd4030114efe993d4eb3c2e67"' }>
                                        <li class="link">
                                            <a href="injectables/CouponsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >CouponsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/DiscountsModule.html" data-type="entity-link" >DiscountsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-DiscountsModule-55dc78ee5922352044ebfa590980523331960bbff7e79b4d2d005c4c6c2c6203df9af47531c43776a3528f069287f4e711bc4daf96c995dd598c310864e1f925"' : 'data-bs-target="#xs-controllers-links-module-DiscountsModule-55dc78ee5922352044ebfa590980523331960bbff7e79b4d2d005c4c6c2c6203df9af47531c43776a3528f069287f4e711bc4daf96c995dd598c310864e1f925"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-DiscountsModule-55dc78ee5922352044ebfa590980523331960bbff7e79b4d2d005c4c6c2c6203df9af47531c43776a3528f069287f4e711bc4daf96c995dd598c310864e1f925"' :
                                            'id="xs-controllers-links-module-DiscountsModule-55dc78ee5922352044ebfa590980523331960bbff7e79b4d2d005c4c6c2c6203df9af47531c43776a3528f069287f4e711bc4daf96c995dd598c310864e1f925"' }>
                                            <li class="link">
                                                <a href="controllers/DiscountsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DiscountsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-DiscountsModule-55dc78ee5922352044ebfa590980523331960bbff7e79b4d2d005c4c6c2c6203df9af47531c43776a3528f069287f4e711bc4daf96c995dd598c310864e1f925"' : 'data-bs-target="#xs-injectables-links-module-DiscountsModule-55dc78ee5922352044ebfa590980523331960bbff7e79b4d2d005c4c6c2c6203df9af47531c43776a3528f069287f4e711bc4daf96c995dd598c310864e1f925"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-DiscountsModule-55dc78ee5922352044ebfa590980523331960bbff7e79b4d2d005c4c6c2c6203df9af47531c43776a3528f069287f4e711bc4daf96c995dd598c310864e1f925"' :
                                        'id="xs-injectables-links-module-DiscountsModule-55dc78ee5922352044ebfa590980523331960bbff7e79b4d2d005c4c6c2c6203df9af47531c43776a3528f069287f4e711bc4daf96c995dd598c310864e1f925"' }>
                                        <li class="link">
                                            <a href="injectables/DiscountsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >DiscountsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/EmailModule.html" data-type="entity-link" >EmailModule</a>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-EmailModule-155d78e29acfca80f7a40cd98a82e9b641080c51257da7a4d87588997630a6a298f2214701664b93e08a7c30d60564514aa90b67cfab1f76399d0784376e6e3c"' : 'data-bs-target="#xs-injectables-links-module-EmailModule-155d78e29acfca80f7a40cd98a82e9b641080c51257da7a4d87588997630a6a298f2214701664b93e08a7c30d60564514aa90b67cfab1f76399d0784376e6e3c"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-EmailModule-155d78e29acfca80f7a40cd98a82e9b641080c51257da7a4d87588997630a6a298f2214701664b93e08a7c30d60564514aa90b67cfab1f76399d0784376e6e3c"' :
                                        'id="xs-injectables-links-module-EmailModule-155d78e29acfca80f7a40cd98a82e9b641080c51257da7a4d87588997630a6a298f2214701664b93e08a7c30d60564514aa90b67cfab1f76399d0784376e6e3c"' }>
                                        <li class="link">
                                            <a href="injectables/EmailQueueService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >EmailQueueService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/EmailService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >EmailService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/FlashSalesModule.html" data-type="entity-link" >FlashSalesModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-FlashSalesModule-679554526b2f4621222de11fd127800b1eca0edc08c01bc7fa1b3935e03a4135aed91dcb93ff4b1575b8535edb9ff852f6564fb0a02aa024ac19b6e9da66602f"' : 'data-bs-target="#xs-controllers-links-module-FlashSalesModule-679554526b2f4621222de11fd127800b1eca0edc08c01bc7fa1b3935e03a4135aed91dcb93ff4b1575b8535edb9ff852f6564fb0a02aa024ac19b6e9da66602f"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-FlashSalesModule-679554526b2f4621222de11fd127800b1eca0edc08c01bc7fa1b3935e03a4135aed91dcb93ff4b1575b8535edb9ff852f6564fb0a02aa024ac19b6e9da66602f"' :
                                            'id="xs-controllers-links-module-FlashSalesModule-679554526b2f4621222de11fd127800b1eca0edc08c01bc7fa1b3935e03a4135aed91dcb93ff4b1575b8535edb9ff852f6564fb0a02aa024ac19b6e9da66602f"' }>
                                            <li class="link">
                                                <a href="controllers/FlashSalesController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FlashSalesController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-FlashSalesModule-679554526b2f4621222de11fd127800b1eca0edc08c01bc7fa1b3935e03a4135aed91dcb93ff4b1575b8535edb9ff852f6564fb0a02aa024ac19b6e9da66602f"' : 'data-bs-target="#xs-injectables-links-module-FlashSalesModule-679554526b2f4621222de11fd127800b1eca0edc08c01bc7fa1b3935e03a4135aed91dcb93ff4b1575b8535edb9ff852f6564fb0a02aa024ac19b6e9da66602f"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-FlashSalesModule-679554526b2f4621222de11fd127800b1eca0edc08c01bc7fa1b3935e03a4135aed91dcb93ff4b1575b8535edb9ff852f6564fb0a02aa024ac19b6e9da66602f"' :
                                        'id="xs-injectables-links-module-FlashSalesModule-679554526b2f4621222de11fd127800b1eca0edc08c01bc7fa1b3935e03a4135aed91dcb93ff4b1575b8535edb9ff852f6564fb0a02aa024ac19b6e9da66602f"' }>
                                        <li class="link">
                                            <a href="injectables/FlashSalesService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >FlashSalesService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/GroupsModule.html" data-type="entity-link" >GroupsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-GroupsModule-2b022af47fa7c1da0d305441f9ce69893ef1539e76def930905772a47856e97d5043fc57a474f3c3b57b09644acd9eebe5dc951114d0fe7ea6117347fd75dc45"' : 'data-bs-target="#xs-controllers-links-module-GroupsModule-2b022af47fa7c1da0d305441f9ce69893ef1539e76def930905772a47856e97d5043fc57a474f3c3b57b09644acd9eebe5dc951114d0fe7ea6117347fd75dc45"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-GroupsModule-2b022af47fa7c1da0d305441f9ce69893ef1539e76def930905772a47856e97d5043fc57a474f3c3b57b09644acd9eebe5dc951114d0fe7ea6117347fd75dc45"' :
                                            'id="xs-controllers-links-module-GroupsModule-2b022af47fa7c1da0d305441f9ce69893ef1539e76def930905772a47856e97d5043fc57a474f3c3b57b09644acd9eebe5dc951114d0fe7ea6117347fd75dc45"' }>
                                            <li class="link">
                                                <a href="controllers/GroupsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >GroupsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-GroupsModule-2b022af47fa7c1da0d305441f9ce69893ef1539e76def930905772a47856e97d5043fc57a474f3c3b57b09644acd9eebe5dc951114d0fe7ea6117347fd75dc45"' : 'data-bs-target="#xs-injectables-links-module-GroupsModule-2b022af47fa7c1da0d305441f9ce69893ef1539e76def930905772a47856e97d5043fc57a474f3c3b57b09644acd9eebe5dc951114d0fe7ea6117347fd75dc45"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-GroupsModule-2b022af47fa7c1da0d305441f9ce69893ef1539e76def930905772a47856e97d5043fc57a474f3c3b57b09644acd9eebe5dc951114d0fe7ea6117347fd75dc45"' :
                                        'id="xs-injectables-links-module-GroupsModule-2b022af47fa7c1da0d305441f9ce69893ef1539e76def930905772a47856e97d5043fc57a474f3c3b57b09644acd9eebe5dc951114d0fe7ea6117347fd75dc45"' }>
                                        <li class="link">
                                            <a href="injectables/GroupsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >GroupsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/MediaModule.html" data-type="entity-link" >MediaModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-MediaModule-eeeb26714729aeef541fac353de3e2f4f2f82676ffe7dc52e159192461a8fef8afd7c76cca5b48ffe59ebcab2e647f1ee0eec734da16a2722d22bec8a1466c3a"' : 'data-bs-target="#xs-controllers-links-module-MediaModule-eeeb26714729aeef541fac353de3e2f4f2f82676ffe7dc52e159192461a8fef8afd7c76cca5b48ffe59ebcab2e647f1ee0eec734da16a2722d22bec8a1466c3a"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-MediaModule-eeeb26714729aeef541fac353de3e2f4f2f82676ffe7dc52e159192461a8fef8afd7c76cca5b48ffe59ebcab2e647f1ee0eec734da16a2722d22bec8a1466c3a"' :
                                            'id="xs-controllers-links-module-MediaModule-eeeb26714729aeef541fac353de3e2f4f2f82676ffe7dc52e159192461a8fef8afd7c76cca5b48ffe59ebcab2e647f1ee0eec734da16a2722d22bec8a1466c3a"' }>
                                            <li class="link">
                                                <a href="controllers/MediaController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MediaController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-MediaModule-eeeb26714729aeef541fac353de3e2f4f2f82676ffe7dc52e159192461a8fef8afd7c76cca5b48ffe59ebcab2e647f1ee0eec734da16a2722d22bec8a1466c3a"' : 'data-bs-target="#xs-injectables-links-module-MediaModule-eeeb26714729aeef541fac353de3e2f4f2f82676ffe7dc52e159192461a8fef8afd7c76cca5b48ffe59ebcab2e647f1ee0eec734da16a2722d22bec8a1466c3a"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-MediaModule-eeeb26714729aeef541fac353de3e2f4f2f82676ffe7dc52e159192461a8fef8afd7c76cca5b48ffe59ebcab2e647f1ee0eec734da16a2722d22bec8a1466c3a"' :
                                        'id="xs-injectables-links-module-MediaModule-eeeb26714729aeef541fac353de3e2f4f2f82676ffe7dc52e159192461a8fef8afd7c76cca5b48ffe59ebcab2e647f1ee0eec734da16a2722d22bec8a1466c3a"' }>
                                        <li class="link">
                                            <a href="injectables/MediaService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >MediaService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/OrderItemsModule.html" data-type="entity-link" >OrderItemsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-OrderItemsModule-21055a7703dade02edbb3fd634ace99fc88deb5f4d859f4970a212e5f3c5f7901813e7c7954f44744ffa493b18187bf43e973efcb4a136f13e1585f7a358fbff"' : 'data-bs-target="#xs-controllers-links-module-OrderItemsModule-21055a7703dade02edbb3fd634ace99fc88deb5f4d859f4970a212e5f3c5f7901813e7c7954f44744ffa493b18187bf43e973efcb4a136f13e1585f7a358fbff"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-OrderItemsModule-21055a7703dade02edbb3fd634ace99fc88deb5f4d859f4970a212e5f3c5f7901813e7c7954f44744ffa493b18187bf43e973efcb4a136f13e1585f7a358fbff"' :
                                            'id="xs-controllers-links-module-OrderItemsModule-21055a7703dade02edbb3fd634ace99fc88deb5f4d859f4970a212e5f3c5f7901813e7c7954f44744ffa493b18187bf43e973efcb4a136f13e1585f7a358fbff"' }>
                                            <li class="link">
                                                <a href="controllers/OrderItemsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >OrderItemsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-OrderItemsModule-21055a7703dade02edbb3fd634ace99fc88deb5f4d859f4970a212e5f3c5f7901813e7c7954f44744ffa493b18187bf43e973efcb4a136f13e1585f7a358fbff"' : 'data-bs-target="#xs-injectables-links-module-OrderItemsModule-21055a7703dade02edbb3fd634ace99fc88deb5f4d859f4970a212e5f3c5f7901813e7c7954f44744ffa493b18187bf43e973efcb4a136f13e1585f7a358fbff"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-OrderItemsModule-21055a7703dade02edbb3fd634ace99fc88deb5f4d859f4970a212e5f3c5f7901813e7c7954f44744ffa493b18187bf43e973efcb4a136f13e1585f7a358fbff"' :
                                        'id="xs-injectables-links-module-OrderItemsModule-21055a7703dade02edbb3fd634ace99fc88deb5f4d859f4970a212e5f3c5f7901813e7c7954f44744ffa493b18187bf43e973efcb4a136f13e1585f7a358fbff"' }>
                                        <li class="link">
                                            <a href="injectables/OrderItemsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >OrderItemsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/OrdersModule.html" data-type="entity-link" >OrdersModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/PaymentsModule.html" data-type="entity-link" >PaymentsModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/PermissionsModule.html" data-type="entity-link" >PermissionsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-PermissionsModule-91e315693516054a08075aede0e4d74360955249d1694834996aabf003876ab2aa65da70326d64a1a2aa264600fd183d1e1b35500d28d817546757b4f32142f3"' : 'data-bs-target="#xs-controllers-links-module-PermissionsModule-91e315693516054a08075aede0e4d74360955249d1694834996aabf003876ab2aa65da70326d64a1a2aa264600fd183d1e1b35500d28d817546757b4f32142f3"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-PermissionsModule-91e315693516054a08075aede0e4d74360955249d1694834996aabf003876ab2aa65da70326d64a1a2aa264600fd183d1e1b35500d28d817546757b4f32142f3"' :
                                            'id="xs-controllers-links-module-PermissionsModule-91e315693516054a08075aede0e4d74360955249d1694834996aabf003876ab2aa65da70326d64a1a2aa264600fd183d1e1b35500d28d817546757b4f32142f3"' }>
                                            <li class="link">
                                                <a href="controllers/PermissionsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PermissionsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-PermissionsModule-91e315693516054a08075aede0e4d74360955249d1694834996aabf003876ab2aa65da70326d64a1a2aa264600fd183d1e1b35500d28d817546757b4f32142f3"' : 'data-bs-target="#xs-injectables-links-module-PermissionsModule-91e315693516054a08075aede0e4d74360955249d1694834996aabf003876ab2aa65da70326d64a1a2aa264600fd183d1e1b35500d28d817546757b4f32142f3"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-PermissionsModule-91e315693516054a08075aede0e4d74360955249d1694834996aabf003876ab2aa65da70326d64a1a2aa264600fd183d1e1b35500d28d817546757b4f32142f3"' :
                                        'id="xs-injectables-links-module-PermissionsModule-91e315693516054a08075aede0e4d74360955249d1694834996aabf003876ab2aa65da70326d64a1a2aa264600fd183d1e1b35500d28d817546757b4f32142f3"' }>
                                        <li class="link">
                                            <a href="injectables/PermissionsSeederProvider.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PermissionsSeederProvider</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/PermissionsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PermissionsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/ProductsModule.html" data-type="entity-link" >ProductsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-ProductsModule-9bfd1535b2197f4d5163a76ce33b26e8032d07bc88f819f8261a55bcf5217184b96d7f0b3d01eb1597b63c25927e2f1e4d2f60634406d90df9ac40b2e2e20188"' : 'data-bs-target="#xs-controllers-links-module-ProductsModule-9bfd1535b2197f4d5163a76ce33b26e8032d07bc88f819f8261a55bcf5217184b96d7f0b3d01eb1597b63c25927e2f1e4d2f60634406d90df9ac40b2e2e20188"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-ProductsModule-9bfd1535b2197f4d5163a76ce33b26e8032d07bc88f819f8261a55bcf5217184b96d7f0b3d01eb1597b63c25927e2f1e4d2f60634406d90df9ac40b2e2e20188"' :
                                            'id="xs-controllers-links-module-ProductsModule-9bfd1535b2197f4d5163a76ce33b26e8032d07bc88f819f8261a55bcf5217184b96d7f0b3d01eb1597b63c25927e2f1e4d2f60634406d90df9ac40b2e2e20188"' }>
                                            <li class="link">
                                                <a href="controllers/ProductsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ProductsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-ProductsModule-9bfd1535b2197f4d5163a76ce33b26e8032d07bc88f819f8261a55bcf5217184b96d7f0b3d01eb1597b63c25927e2f1e4d2f60634406d90df9ac40b2e2e20188"' : 'data-bs-target="#xs-injectables-links-module-ProductsModule-9bfd1535b2197f4d5163a76ce33b26e8032d07bc88f819f8261a55bcf5217184b96d7f0b3d01eb1597b63c25927e2f1e4d2f60634406d90df9ac40b2e2e20188"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-ProductsModule-9bfd1535b2197f4d5163a76ce33b26e8032d07bc88f819f8261a55bcf5217184b96d7f0b3d01eb1597b63c25927e2f1e4d2f60634406d90df9ac40b2e2e20188"' :
                                        'id="xs-injectables-links-module-ProductsModule-9bfd1535b2197f4d5163a76ce33b26e8032d07bc88f819f8261a55bcf5217184b96d7f0b3d01eb1597b63c25927e2f1e4d2f60634406d90df9ac40b2e2e20188"' }>
                                        <li class="link">
                                            <a href="injectables/ProductsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >ProductsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/PromotionsModule.html" data-type="entity-link" >PromotionsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-PromotionsModule-70d011a57a92a3a5535097bbeeb4d97b31ac49deb58c5b03209ebd465b55d39d01c86aa5c25d76ab8ea986fc41601ca165a4e4bceffac2348a9864ab582640b4"' : 'data-bs-target="#xs-controllers-links-module-PromotionsModule-70d011a57a92a3a5535097bbeeb4d97b31ac49deb58c5b03209ebd465b55d39d01c86aa5c25d76ab8ea986fc41601ca165a4e4bceffac2348a9864ab582640b4"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-PromotionsModule-70d011a57a92a3a5535097bbeeb4d97b31ac49deb58c5b03209ebd465b55d39d01c86aa5c25d76ab8ea986fc41601ca165a4e4bceffac2348a9864ab582640b4"' :
                                            'id="xs-controllers-links-module-PromotionsModule-70d011a57a92a3a5535097bbeeb4d97b31ac49deb58c5b03209ebd465b55d39d01c86aa5c25d76ab8ea986fc41601ca165a4e4bceffac2348a9864ab582640b4"' }>
                                            <li class="link">
                                                <a href="controllers/PromotionsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PromotionsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-PromotionsModule-70d011a57a92a3a5535097bbeeb4d97b31ac49deb58c5b03209ebd465b55d39d01c86aa5c25d76ab8ea986fc41601ca165a4e4bceffac2348a9864ab582640b4"' : 'data-bs-target="#xs-injectables-links-module-PromotionsModule-70d011a57a92a3a5535097bbeeb4d97b31ac49deb58c5b03209ebd465b55d39d01c86aa5c25d76ab8ea986fc41601ca165a4e4bceffac2348a9864ab582640b4"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-PromotionsModule-70d011a57a92a3a5535097bbeeb4d97b31ac49deb58c5b03209ebd465b55d39d01c86aa5c25d76ab8ea986fc41601ca165a4e4bceffac2348a9864ab582640b4"' :
                                        'id="xs-injectables-links-module-PromotionsModule-70d011a57a92a3a5535097bbeeb4d97b31ac49deb58c5b03209ebd465b55d39d01c86aa5c25d76ab8ea986fc41601ca165a4e4bceffac2348a9864ab582640b4"' }>
                                        <li class="link">
                                            <a href="injectables/PromotionsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >PromotionsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/SalesEventsModule.html" data-type="entity-link" >SalesEventsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-SalesEventsModule-62876c5cc6d89215b55f9a47b1902275f3eb6e0be985bf38d3ecb060e7589af206f710f42573add6ccfc00d357535ee599caee0aea9060f0ba56c660068158b8"' : 'data-bs-target="#xs-controllers-links-module-SalesEventsModule-62876c5cc6d89215b55f9a47b1902275f3eb6e0be985bf38d3ecb060e7589af206f710f42573add6ccfc00d357535ee599caee0aea9060f0ba56c660068158b8"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-SalesEventsModule-62876c5cc6d89215b55f9a47b1902275f3eb6e0be985bf38d3ecb060e7589af206f710f42573add6ccfc00d357535ee599caee0aea9060f0ba56c660068158b8"' :
                                            'id="xs-controllers-links-module-SalesEventsModule-62876c5cc6d89215b55f9a47b1902275f3eb6e0be985bf38d3ecb060e7589af206f710f42573add6ccfc00d357535ee599caee0aea9060f0ba56c660068158b8"' }>
                                            <li class="link">
                                                <a href="controllers/SalesEventsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SalesEventsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-SalesEventsModule-62876c5cc6d89215b55f9a47b1902275f3eb6e0be985bf38d3ecb060e7589af206f710f42573add6ccfc00d357535ee599caee0aea9060f0ba56c660068158b8"' : 'data-bs-target="#xs-injectables-links-module-SalesEventsModule-62876c5cc6d89215b55f9a47b1902275f3eb6e0be985bf38d3ecb060e7589af206f710f42573add6ccfc00d357535ee599caee0aea9060f0ba56c660068158b8"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-SalesEventsModule-62876c5cc6d89215b55f9a47b1902275f3eb6e0be985bf38d3ecb060e7589af206f710f42573add6ccfc00d357535ee599caee0aea9060f0ba56c660068158b8"' :
                                        'id="xs-injectables-links-module-SalesEventsModule-62876c5cc6d89215b55f9a47b1902275f3eb6e0be985bf38d3ecb060e7589af206f710f42573add6ccfc00d357535ee599caee0aea9060f0ba56c660068158b8"' }>
                                        <li class="link">
                                            <a href="injectables/SalesEventsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SalesEventsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/SeriesModule.html" data-type="entity-link" >SeriesModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-SeriesModule-81e1bd523d9cb1d7569805315e8c840f438e1d4bb03b07ea2b245d0a24328b46b8f32e6fdfe4b8e17257dc2b08fcc7fcce8fea95a06a48ce333dca5795e68241"' : 'data-bs-target="#xs-controllers-links-module-SeriesModule-81e1bd523d9cb1d7569805315e8c840f438e1d4bb03b07ea2b245d0a24328b46b8f32e6fdfe4b8e17257dc2b08fcc7fcce8fea95a06a48ce333dca5795e68241"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-SeriesModule-81e1bd523d9cb1d7569805315e8c840f438e1d4bb03b07ea2b245d0a24328b46b8f32e6fdfe4b8e17257dc2b08fcc7fcce8fea95a06a48ce333dca5795e68241"' :
                                            'id="xs-controllers-links-module-SeriesModule-81e1bd523d9cb1d7569805315e8c840f438e1d4bb03b07ea2b245d0a24328b46b8f32e6fdfe4b8e17257dc2b08fcc7fcce8fea95a06a48ce333dca5795e68241"' }>
                                            <li class="link">
                                                <a href="controllers/SeriesController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SeriesController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-SeriesModule-81e1bd523d9cb1d7569805315e8c840f438e1d4bb03b07ea2b245d0a24328b46b8f32e6fdfe4b8e17257dc2b08fcc7fcce8fea95a06a48ce333dca5795e68241"' : 'data-bs-target="#xs-injectables-links-module-SeriesModule-81e1bd523d9cb1d7569805315e8c840f438e1d4bb03b07ea2b245d0a24328b46b8f32e6fdfe4b8e17257dc2b08fcc7fcce8fea95a06a48ce333dca5795e68241"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-SeriesModule-81e1bd523d9cb1d7569805315e8c840f438e1d4bb03b07ea2b245d0a24328b46b8f32e6fdfe4b8e17257dc2b08fcc7fcce8fea95a06a48ce333dca5795e68241"' :
                                        'id="xs-injectables-links-module-SeriesModule-81e1bd523d9cb1d7569805315e8c840f438e1d4bb03b07ea2b245d0a24328b46b8f32e6fdfe4b8e17257dc2b08fcc7fcce8fea95a06a48ce333dca5795e68241"' }>
                                        <li class="link">
                                            <a href="injectables/SeriesService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >SeriesService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/TagsModule.html" data-type="entity-link" >TagsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-TagsModule-456345272c998032c4e40c18763bb267d070347662110e97ecf0ecf2954c4fac45d4a83771986fb75dbf03a9d0f580b57a0479fd56c45222ca6d873c3f159f2e"' : 'data-bs-target="#xs-controllers-links-module-TagsModule-456345272c998032c4e40c18763bb267d070347662110e97ecf0ecf2954c4fac45d4a83771986fb75dbf03a9d0f580b57a0479fd56c45222ca6d873c3f159f2e"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-TagsModule-456345272c998032c4e40c18763bb267d070347662110e97ecf0ecf2954c4fac45d4a83771986fb75dbf03a9d0f580b57a0479fd56c45222ca6d873c3f159f2e"' :
                                            'id="xs-controllers-links-module-TagsModule-456345272c998032c4e40c18763bb267d070347662110e97ecf0ecf2954c4fac45d4a83771986fb75dbf03a9d0f580b57a0479fd56c45222ca6d873c3f159f2e"' }>
                                            <li class="link">
                                                <a href="controllers/TagsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TagsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-TagsModule-456345272c998032c4e40c18763bb267d070347662110e97ecf0ecf2954c4fac45d4a83771986fb75dbf03a9d0f580b57a0479fd56c45222ca6d873c3f159f2e"' : 'data-bs-target="#xs-injectables-links-module-TagsModule-456345272c998032c4e40c18763bb267d070347662110e97ecf0ecf2954c4fac45d4a83771986fb75dbf03a9d0f580b57a0479fd56c45222ca6d873c3f159f2e"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-TagsModule-456345272c998032c4e40c18763bb267d070347662110e97ecf0ecf2954c4fac45d4a83771986fb75dbf03a9d0f580b57a0479fd56c45222ca6d873c3f159f2e"' :
                                        'id="xs-injectables-links-module-TagsModule-456345272c998032c4e40c18763bb267d070347662110e97ecf0ecf2954c4fac45d4a83771986fb75dbf03a9d0f580b57a0479fd56c45222ca6d873c3f159f2e"' }>
                                        <li class="link">
                                            <a href="injectables/TagsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >TagsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/UsersModule.html" data-type="entity-link" >UsersModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-UsersModule-bbac4559679296b5caca5debe135c9fa65de77fcd2592f5a12a14a04dbae174bfce5c941880223c1ca1d389a500fc08ff9cd902e2ff5a89e7ccda0f005690503"' : 'data-bs-target="#xs-controllers-links-module-UsersModule-bbac4559679296b5caca5debe135c9fa65de77fcd2592f5a12a14a04dbae174bfce5c941880223c1ca1d389a500fc08ff9cd902e2ff5a89e7ccda0f005690503"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-UsersModule-bbac4559679296b5caca5debe135c9fa65de77fcd2592f5a12a14a04dbae174bfce5c941880223c1ca1d389a500fc08ff9cd902e2ff5a89e7ccda0f005690503"' :
                                            'id="xs-controllers-links-module-UsersModule-bbac4559679296b5caca5debe135c9fa65de77fcd2592f5a12a14a04dbae174bfce5c941880223c1ca1d389a500fc08ff9cd902e2ff5a89e7ccda0f005690503"' }>
                                            <li class="link">
                                                <a href="controllers/UsersController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-UsersModule-bbac4559679296b5caca5debe135c9fa65de77fcd2592f5a12a14a04dbae174bfce5c941880223c1ca1d389a500fc08ff9cd902e2ff5a89e7ccda0f005690503"' : 'data-bs-target="#xs-injectables-links-module-UsersModule-bbac4559679296b5caca5debe135c9fa65de77fcd2592f5a12a14a04dbae174bfce5c941880223c1ca1d389a500fc08ff9cd902e2ff5a89e7ccda0f005690503"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-UsersModule-bbac4559679296b5caca5debe135c9fa65de77fcd2592f5a12a14a04dbae174bfce5c941880223c1ca1d389a500fc08ff9cd902e2ff5a89e7ccda0f005690503"' :
                                        'id="xs-injectables-links-module-UsersModule-bbac4559679296b5caca5debe135c9fa65de77fcd2592f5a12a14a04dbae174bfce5c941880223c1ca1d389a500fc08ff9cd902e2ff5a89e7ccda0f005690503"' }>
                                        <li class="link">
                                            <a href="injectables/UsersService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/VendorsModule.html" data-type="entity-link" >VendorsModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/VerificationsModule.html" data-type="entity-link" >VerificationsModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-VerificationsModule-09f24e71996366c602402b5995ddd2fad2398603332009ab2a60ad61b9e5329a687a7797dc0b4725c6518c13e0b0790caea1122ab18b8dbb4172ac640f20d059"' : 'data-bs-target="#xs-controllers-links-module-VerificationsModule-09f24e71996366c602402b5995ddd2fad2398603332009ab2a60ad61b9e5329a687a7797dc0b4725c6518c13e0b0790caea1122ab18b8dbb4172ac640f20d059"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-VerificationsModule-09f24e71996366c602402b5995ddd2fad2398603332009ab2a60ad61b9e5329a687a7797dc0b4725c6518c13e0b0790caea1122ab18b8dbb4172ac640f20d059"' :
                                            'id="xs-controllers-links-module-VerificationsModule-09f24e71996366c602402b5995ddd2fad2398603332009ab2a60ad61b9e5329a687a7797dc0b4725c6518c13e0b0790caea1122ab18b8dbb4172ac640f20d059"' }>
                                            <li class="link">
                                                <a href="controllers/VerificationsController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >VerificationsController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-VerificationsModule-09f24e71996366c602402b5995ddd2fad2398603332009ab2a60ad61b9e5329a687a7797dc0b4725c6518c13e0b0790caea1122ab18b8dbb4172ac640f20d059"' : 'data-bs-target="#xs-injectables-links-module-VerificationsModule-09f24e71996366c602402b5995ddd2fad2398603332009ab2a60ad61b9e5329a687a7797dc0b4725c6518c13e0b0790caea1122ab18b8dbb4172ac640f20d059"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-VerificationsModule-09f24e71996366c602402b5995ddd2fad2398603332009ab2a60ad61b9e5329a687a7797dc0b4725c6518c13e0b0790caea1122ab18b8dbb4172ac640f20d059"' :
                                        'id="xs-injectables-links-module-VerificationsModule-09f24e71996366c602402b5995ddd2fad2398603332009ab2a60ad61b9e5329a687a7797dc0b4725c6518c13e0b0790caea1122ab18b8dbb4172ac640f20d059"' }>
                                        <li class="link">
                                            <a href="injectables/VerificationsService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >VerificationsService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/VouchersModule.html" data-type="entity-link" >VouchersModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-VouchersModule-61f0506df88e2b4458d726a0b9b9ff6e93c7ab35228ede1049416422fed31d8658a8ffd0dc28f0277d1ead6ac09b095a9d76d11fb6aec03512132bc31953f891"' : 'data-bs-target="#xs-controllers-links-module-VouchersModule-61f0506df88e2b4458d726a0b9b9ff6e93c7ab35228ede1049416422fed31d8658a8ffd0dc28f0277d1ead6ac09b095a9d76d11fb6aec03512132bc31953f891"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-VouchersModule-61f0506df88e2b4458d726a0b9b9ff6e93c7ab35228ede1049416422fed31d8658a8ffd0dc28f0277d1ead6ac09b095a9d76d11fb6aec03512132bc31953f891"' :
                                            'id="xs-controllers-links-module-VouchersModule-61f0506df88e2b4458d726a0b9b9ff6e93c7ab35228ede1049416422fed31d8658a8ffd0dc28f0277d1ead6ac09b095a9d76d11fb6aec03512132bc31953f891"' }>
                                            <li class="link">
                                                <a href="controllers/VouchersController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >VouchersController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-VouchersModule-61f0506df88e2b4458d726a0b9b9ff6e93c7ab35228ede1049416422fed31d8658a8ffd0dc28f0277d1ead6ac09b095a9d76d11fb6aec03512132bc31953f891"' : 'data-bs-target="#xs-injectables-links-module-VouchersModule-61f0506df88e2b4458d726a0b9b9ff6e93c7ab35228ede1049416422fed31d8658a8ffd0dc28f0277d1ead6ac09b095a9d76d11fb6aec03512132bc31953f891"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-VouchersModule-61f0506df88e2b4458d726a0b9b9ff6e93c7ab35228ede1049416422fed31d8658a8ffd0dc28f0277d1ead6ac09b095a9d76d11fb6aec03512132bc31953f891"' :
                                        'id="xs-injectables-links-module-VouchersModule-61f0506df88e2b4458d726a0b9b9ff6e93c7ab35228ede1049416422fed31d8658a8ffd0dc28f0277d1ead6ac09b095a9d76d11fb6aec03512132bc31953f891"' }>
                                        <li class="link">
                                            <a href="injectables/VouchersService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >VouchersService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                </ul>
                </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#controllers-links"' :
                                'data-bs-target="#xs-controllers-links"' }>
                                <span class="icon ion-md-swap"></span>
                                <span>Controllers</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="controllers-links"' : 'id="xs-controllers-links"' }>
                                <li class="link">
                                    <a href="controllers/AppController.html" data-type="entity-link" >AppController</a>
                                </li>
                            </ul>
                        </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#entities-links"' :
                                'data-bs-target="#xs-entities-links"' }>
                                <span class="icon ion-ios-apps"></span>
                                <span>Entities</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="entities-links"' : 'id="xs-entities-links"' }>
                                <li class="link">
                                    <a href="entities/Author.html" data-type="entity-link" >Author</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Bundle.html" data-type="entity-link" >Bundle</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Category.html" data-type="entity-link" >Category</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Coupon.html" data-type="entity-link" >Coupon</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Discount.html" data-type="entity-link" >Discount</a>
                                </li>
                                <li class="link">
                                    <a href="entities/FlashSale.html" data-type="entity-link" >FlashSale</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Group.html" data-type="entity-link" >Group</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Permission.html" data-type="entity-link" >Permission</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Product.html" data-type="entity-link" >Product</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Series.html" data-type="entity-link" >Series</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Tag.html" data-type="entity-link" >Tag</a>
                                </li>
                                <li class="link">
                                    <a href="entities/User.html" data-type="entity-link" >User</a>
                                </li>
                                <li class="link">
                                    <a href="entities/VerificationCode.html" data-type="entity-link" >VerificationCode</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Voucher.html" data-type="entity-link" >Voucher</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#classes-links"' :
                            'data-bs-target="#xs-classes-links"' }>
                            <span class="icon ion-ios-paper"></span>
                            <span>Classes</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="classes-links"' : 'id="xs-classes-links"' }>
                            <li class="link">
                                <a href="classes/AddUsersToGroupDto.html" data-type="entity-link" >AddUsersToGroupDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/ApiResponseDto.html" data-type="entity-link" >ApiResponseDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateAuthorDto.html" data-type="entity-link" >CreateAuthorDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateBundleDto.html" data-type="entity-link" >CreateBundleDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateCategoryDto.html" data-type="entity-link" >CreateCategoryDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateDiscountDto.html" data-type="entity-link" >CreateDiscountDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateGroupDto.html" data-type="entity-link" >CreateGroupDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreatePermissionDto.html" data-type="entity-link" >CreatePermissionDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateProductDto.html" data-type="entity-link" >CreateProductDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateSeriesDto.html" data-type="entity-link" >CreateSeriesDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateTagDto.html" data-type="entity-link" >CreateTagDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateUserDto.html" data-type="entity-link" >CreateUserDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/EmailProcessor.html" data-type="entity-link" >EmailProcessor</a>
                            </li>
                            <li class="link">
                                <a href="classes/EntityWithTimestamp.html" data-type="entity-link" >EntityWithTimestamp</a>
                            </li>
                            <li class="link">
                                <a href="classes/FilterProductDto.html" data-type="entity-link" >FilterProductDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/HttpExceptionFilter.html" data-type="entity-link" >HttpExceptionFilter</a>
                            </li>
                            <li class="link">
                                <a href="classes/RefreshTokenDto.html" data-type="entity-link" >RefreshTokenDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/SendEmailVerificationDto.html" data-type="entity-link" >SendEmailVerificationDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/SignInDto.html" data-type="entity-link" >SignInDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/SignUpDto.html" data-type="entity-link" >SignUpDto</a>
                            </li>
                        </ul>
                    </li>
                        <li class="chapter">
                            <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#injectables-links"' :
                                'data-bs-target="#xs-injectables-links"' }>
                                <span class="icon ion-md-arrow-round-down"></span>
                                <span>Injectables</span>
                                <span class="icon ion-ios-arrow-down"></span>
                            </div>
                            <ul class="links collapse " ${ isNormalMode ? 'id="injectables-links"' : 'id="xs-injectables-links"' }>
                                <li class="link">
                                    <a href="injectables/ApiDataResponseInterceptor.html" data-type="entity-link" >ApiDataResponseInterceptor</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/BcryptProvider.html" data-type="entity-link" >BcryptProvider</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/HashingProvider.html" data-type="entity-link" >HashingProvider</a>
                                </li>
                                <li class="link">
                                    <a href="injectables/PinoLoggerInterceptor.html" data-type="entity-link" >PinoLoggerInterceptor</a>
                                </li>
                            </ul>
                        </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#guards-links"' :
                            'data-bs-target="#xs-guards-links"' }>
                            <span class="icon ion-ios-lock"></span>
                            <span>Guards</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="guards-links"' : 'id="xs-guards-links"' }>
                            <li class="link">
                                <a href="guards/JwtAuthGuard.html" data-type="entity-link" >JwtAuthGuard</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#interfaces-links"' :
                            'data-bs-target="#xs-interfaces-links"' }>
                            <span class="icon ion-md-information-circle-outline"></span>
                            <span>Interfaces</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? ' id="interfaces-links"' : 'id="xs-interfaces-links"' }>
                            <li class="link">
                                <a href="interfaces/IActiveUser.html" data-type="entity-link" >IActiveUser</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/IAuthToken.html" data-type="entity-link" >IAuthToken</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/IMailConfig.html" data-type="entity-link" >IMailConfig</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/IRequestWithUser.html" data-type="entity-link" >IRequestWithUser</a>
                            </li>
                            <li class="link">
                                <a href="interfaces/LogMessage.html" data-type="entity-link" >LogMessage</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ? 'data-bs-target="#miscellaneous-links"'
                            : 'data-bs-target="#xs-miscellaneous-links"' }>
                            <span class="icon ion-ios-cube"></span>
                            <span>Miscellaneous</span>
                            <span class="icon ion-ios-arrow-down"></span>
                        </div>
                        <ul class="links collapse " ${ isNormalMode ? 'id="miscellaneous-links"' : 'id="xs-miscellaneous-links"' }>
                            <li class="link">
                                <a href="miscellaneous/enumerations.html" data-type="entity-link">Enums</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/functions.html" data-type="entity-link">Functions</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/typealiases.html" data-type="entity-link">Type aliases</a>
                            </li>
                            <li class="link">
                                <a href="miscellaneous/variables.html" data-type="entity-link">Variables</a>
                            </li>
                        </ul>
                    </li>
                    <li class="chapter">
                        <a data-type="chapter-link" href="coverage.html"><span class="icon ion-ios-stats"></span>Documentation coverage</a>
                    </li>
                    <li class="divider"></li>
                    <li class="copyright">
                        Documentation generated using <a href="https://compodoc.app/" target="_blank" rel="noopener noreferrer">
                            <img data-src="images/compodoc-vectorise.png" class="img-responsive" data-type="compodoc-logo">
                        </a>
                    </li>
            </ul>
        </nav>
        `);
        this.innerHTML = tp.strings;
    }
});