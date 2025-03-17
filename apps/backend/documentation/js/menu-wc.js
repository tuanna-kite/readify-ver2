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
                                            'data-bs-target="#controllers-links-module-AppModule-6c90c88ebfc656c74bf05a0e67bb8d1088af1478632190bc6c09d73392ad056f36069f4b713a49ceafb7cddceee7f2502e66e3616b1607106176c2f419bbd74c"' : 'data-bs-target="#xs-controllers-links-module-AppModule-6c90c88ebfc656c74bf05a0e67bb8d1088af1478632190bc6c09d73392ad056f36069f4b713a49ceafb7cddceee7f2502e66e3616b1607106176c2f419bbd74c"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AppModule-6c90c88ebfc656c74bf05a0e67bb8d1088af1478632190bc6c09d73392ad056f36069f4b713a49ceafb7cddceee7f2502e66e3616b1607106176c2f419bbd74c"' :
                                            'id="xs-controllers-links-module-AppModule-6c90c88ebfc656c74bf05a0e67bb8d1088af1478632190bc6c09d73392ad056f36069f4b713a49ceafb7cddceee7f2502e66e3616b1607106176c2f419bbd74c"' }>
                                            <li class="link">
                                                <a href="controllers/AppController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AppModule-6c90c88ebfc656c74bf05a0e67bb8d1088af1478632190bc6c09d73392ad056f36069f4b713a49ceafb7cddceee7f2502e66e3616b1607106176c2f419bbd74c"' : 'data-bs-target="#xs-injectables-links-module-AppModule-6c90c88ebfc656c74bf05a0e67bb8d1088af1478632190bc6c09d73392ad056f36069f4b713a49ceafb7cddceee7f2502e66e3616b1607106176c2f419bbd74c"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AppModule-6c90c88ebfc656c74bf05a0e67bb8d1088af1478632190bc6c09d73392ad056f36069f4b713a49ceafb7cddceee7f2502e66e3616b1607106176c2f419bbd74c"' :
                                        'id="xs-injectables-links-module-AppModule-6c90c88ebfc656c74bf05a0e67bb8d1088af1478632190bc6c09d73392ad056f36069f4b713a49ceafb7cddceee7f2502e66e3616b1607106176c2f419bbd74c"' }>
                                        <li class="link">
                                            <a href="injectables/AppLoggerService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppLoggerService</a>
                                        </li>
                                        <li class="link">
                                            <a href="injectables/AppService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AppService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/AuthModule.html" data-type="entity-link" >AuthModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-AuthModule-606c99965561cce35af351819b1da056f85aefeb20b42a960b9d787cfcef1208ee106b8c70e11b1adde15cb50d8aedda9a9b9e7a69dc45920c05698655de5023"' : 'data-bs-target="#xs-controllers-links-module-AuthModule-606c99965561cce35af351819b1da056f85aefeb20b42a960b9d787cfcef1208ee106b8c70e11b1adde15cb50d8aedda9a9b9e7a69dc45920c05698655de5023"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-AuthModule-606c99965561cce35af351819b1da056f85aefeb20b42a960b9d787cfcef1208ee106b8c70e11b1adde15cb50d8aedda9a9b9e7a69dc45920c05698655de5023"' :
                                            'id="xs-controllers-links-module-AuthModule-606c99965561cce35af351819b1da056f85aefeb20b42a960b9d787cfcef1208ee106b8c70e11b1adde15cb50d8aedda9a9b9e7a69dc45920c05698655de5023"' }>
                                            <li class="link">
                                                <a href="controllers/AuthController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-AuthModule-606c99965561cce35af351819b1da056f85aefeb20b42a960b9d787cfcef1208ee106b8c70e11b1adde15cb50d8aedda9a9b9e7a69dc45920c05698655de5023"' : 'data-bs-target="#xs-injectables-links-module-AuthModule-606c99965561cce35af351819b1da056f85aefeb20b42a960b9d787cfcef1208ee106b8c70e11b1adde15cb50d8aedda9a9b9e7a69dc45920c05698655de5023"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-AuthModule-606c99965561cce35af351819b1da056f85aefeb20b42a960b9d787cfcef1208ee106b8c70e11b1adde15cb50d8aedda9a9b9e7a69dc45920c05698655de5023"' :
                                        'id="xs-injectables-links-module-AuthModule-606c99965561cce35af351819b1da056f85aefeb20b42a960b9d787cfcef1208ee106b8c70e11b1adde15cb50d8aedda9a9b9e7a69dc45920c05698655de5023"' }>
                                        <li class="link">
                                            <a href="injectables/AuthService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >AuthService</a>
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
                            </li>
                            <li class="link">
                                <a href="modules/CategoriesModule.html" data-type="entity-link" >CategoriesModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/ContactsModule.html" data-type="entity-link" >ContactsModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/EmailModule.html" data-type="entity-link" >EmailModule</a>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-EmailModule-bdb4621fee93327f8457c4ec0f9993af429d705d3230917631d5cbdc021f0f2144622c3132904e5a41f86c095808287863040bb1f6f291182a8d9f3374405cfb"' : 'data-bs-target="#xs-injectables-links-module-EmailModule-bdb4621fee93327f8457c4ec0f9993af429d705d3230917631d5cbdc021f0f2144622c3132904e5a41f86c095808287863040bb1f6f291182a8d9f3374405cfb"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-EmailModule-bdb4621fee93327f8457c4ec0f9993af429d705d3230917631d5cbdc021f0f2144622c3132904e5a41f86c095808287863040bb1f6f291182a8d9f3374405cfb"' :
                                        'id="xs-injectables-links-module-EmailModule-bdb4621fee93327f8457c4ec0f9993af429d705d3230917631d5cbdc021f0f2144622c3132904e5a41f86c095808287863040bb1f6f291182a8d9f3374405cfb"' }>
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
                            </li>
                            <li class="link">
                                <a href="modules/TagsModule.html" data-type="entity-link" >TagsModule</a>
                            </li>
                            <li class="link">
                                <a href="modules/UsersModule.html" data-type="entity-link" >UsersModule</a>
                                    <li class="chapter inner">
                                        <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                            'data-bs-target="#controllers-links-module-UsersModule-58795ae342fac2be154b2c2733c126e148e6571f4a8cf16c7b8c837b449ae9f02155e5a5713c153ccae8152a97a1a0adfb88b9a024acf0dfaf8b56ac9c307114"' : 'data-bs-target="#xs-controllers-links-module-UsersModule-58795ae342fac2be154b2c2733c126e148e6571f4a8cf16c7b8c837b449ae9f02155e5a5713c153ccae8152a97a1a0adfb88b9a024acf0dfaf8b56ac9c307114"' }>
                                            <span class="icon ion-md-swap"></span>
                                            <span>Controllers</span>
                                            <span class="icon ion-ios-arrow-down"></span>
                                        </div>
                                        <ul class="links collapse" ${ isNormalMode ? 'id="controllers-links-module-UsersModule-58795ae342fac2be154b2c2733c126e148e6571f4a8cf16c7b8c837b449ae9f02155e5a5713c153ccae8152a97a1a0adfb88b9a024acf0dfaf8b56ac9c307114"' :
                                            'id="xs-controllers-links-module-UsersModule-58795ae342fac2be154b2c2733c126e148e6571f4a8cf16c7b8c837b449ae9f02155e5a5713c153ccae8152a97a1a0adfb88b9a024acf0dfaf8b56ac9c307114"' }>
                                            <li class="link">
                                                <a href="controllers/UsersController.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersController</a>
                                            </li>
                                        </ul>
                                    </li>
                                <li class="chapter inner">
                                    <div class="simple menu-toggler" data-bs-toggle="collapse" ${ isNormalMode ?
                                        'data-bs-target="#injectables-links-module-UsersModule-58795ae342fac2be154b2c2733c126e148e6571f4a8cf16c7b8c837b449ae9f02155e5a5713c153ccae8152a97a1a0adfb88b9a024acf0dfaf8b56ac9c307114"' : 'data-bs-target="#xs-injectables-links-module-UsersModule-58795ae342fac2be154b2c2733c126e148e6571f4a8cf16c7b8c837b449ae9f02155e5a5713c153ccae8152a97a1a0adfb88b9a024acf0dfaf8b56ac9c307114"' }>
                                        <span class="icon ion-md-arrow-round-down"></span>
                                        <span>Injectables</span>
                                        <span class="icon ion-ios-arrow-down"></span>
                                    </div>
                                    <ul class="links collapse" ${ isNormalMode ? 'id="injectables-links-module-UsersModule-58795ae342fac2be154b2c2733c126e148e6571f4a8cf16c7b8c837b449ae9f02155e5a5713c153ccae8152a97a1a0adfb88b9a024acf0dfaf8b56ac9c307114"' :
                                        'id="xs-injectables-links-module-UsersModule-58795ae342fac2be154b2c2733c126e148e6571f4a8cf16c7b8c837b449ae9f02155e5a5713c153ccae8152a97a1a0adfb88b9a024acf0dfaf8b56ac9c307114"' }>
                                        <li class="link">
                                            <a href="injectables/UsersService.html" data-type="entity-link" data-context="sub-entity" data-context-id="modules" >UsersService</a>
                                        </li>
                                    </ul>
                                </li>
                            </li>
                            <li class="link">
                                <a href="modules/VendorsModule.html" data-type="entity-link" >VendorsModule</a>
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
                                    <a href="entities/Group.html" data-type="entity-link" >Group</a>
                                </li>
                                <li class="link">
                                    <a href="entities/Permission.html" data-type="entity-link" >Permission</a>
                                </li>
                                <li class="link">
                                    <a href="entities/User.html" data-type="entity-link" >User</a>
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
                                <a href="classes/CreateGroupDto.html" data-type="entity-link" >CreateGroupDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreatePermissionDto.html" data-type="entity-link" >CreatePermissionDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/CreateUserDto.html" data-type="entity-link" >CreateUserDto</a>
                            </li>
                            <li class="link">
                                <a href="classes/EmailProcessor.html" data-type="entity-link" >EmailProcessor</a>
                            </li>
                            <li class="link">
                                <a href="classes/HttpExceptionFilter.html" data-type="entity-link" >HttpExceptionFilter</a>
                            </li>
                            <li class="link">
                                <a href="classes/RefreshTokenDto.html" data-type="entity-link" >RefreshTokenDto</a>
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