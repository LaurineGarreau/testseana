/* Seanapps Pro · prototype (données d’exemple) */
const BUILD='24/11 à 12:00';
/* Icônes : bibliothèque Seanapps (Seanapps/Library, style Lucide, trait 1,5) */
const I = {"info": "<path d=\"M12 16V12M12 8H12.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z\"/>", "grid": "<path d=\"M9 3H4C3.44772 3 3 3.44772 3 4V11C3 11.5523 3.44772 12 4 12H9C9.55228 12 10 11.5523 10 11V4C10 3.44772 9.55228 3 9 3Z\"/><path d=\"M20 3H15C14.4477 3 14 3.44772 14 4V7C14 7.55228 14.4477 8 15 8H20C20.5523 8 21 7.55228 21 7V4C21 3.44772 20.5523 3 20 3Z\"/><path d=\"M20 12H15C14.4477 12 14 12.4477 14 13V20C14 20.5523 14.4477 21 15 21H20C20.5523 21 21 20.5523 21 20V13C21 12.4477 20.5523 12 20 12Z\"/><path d=\"M9 16H4C3.44772 16 3 16.4477 3 17V20C3 20.5523 3.44772 21 4 21H9C9.55228 21 10 20.5523 10 20V17C10 16.4477 9.55228 16 9 16Z\"/>", "boat": "<path d=\"M10 2L21 14H3L10 2ZM10 2V18M22 18H2C2 19.0609 2.42143 20.0783 3.17157 20.8284C3.92172 21.5786 4.93913 22 6 22H18C19.0609 22 20.0783 21.5786 20.8284 20.8284C21.5786 20.0783 22 19.0609 22 18Z\"/>", "search": "<path d=\"M21.0002 21L16.7002 16.7M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z\"/>", "bell": "<path d=\"M10.3 21C10.4674 21.3044 10.7135 21.5583 11.0125 21.7352C11.3116 21.912 11.6526 22.0053 12 22.0053C12.3475 22.0053 12.6885 21.912 12.9876 21.7352C13.2866 21.5583 13.5327 21.3044 13.7 21M6 8C6 6.4087 6.63214 4.88258 7.75736 3.75736C8.88258 2.63214 10.4087 2 12 2C13.5913 2 15.1174 2.63214 16.2426 3.75736C17.3679 4.88258 18 6.4087 18 8C18 15 21 17 21 17H3C3 17 6 15 6 8Z\"/>", "chev": "<path d=\"M9 18L15 12L9 6\"/>", "back": "<path d=\"M15 18L9 12L15 6\"/>", "users": "<path d=\"M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H6C4.93913 15 3.92172 15.4214 3.17157 16.1716C2.42143 16.9217 2 17.9391 2 19V21M22 20.9999V18.9999C21.9993 18.1136 21.7044 17.2527 21.1614 16.5522C20.6184 15.8517 19.8581 15.3515 19 15.1299M16 3.12988C16.8604 3.35018 17.623 3.85058 18.1676 4.55219C18.7122 5.2538 19.0078 6.11671 19.0078 7.00488C19.0078 7.89305 18.7122 8.75596 18.1676 9.45757C17.623 10.1592 16.8604 10.6596 16 10.8799M13 7C13 9.20914 11.2091 11 9 11C6.79086 11 5 9.20914 5 7C5 4.79086 6.79086 3 9 3C11.2091 3 13 4.79086 13 7Z\"/>", "msg": "<path d=\"M18 9H20C20.5304 9 21.0391 9.21071 21.4142 9.58579C21.7893 9.96086 22 10.4696 22 11V22L18 18H12C11.4696 18 10.9609 17.7893 10.5858 17.4142C10.2107 17.0391 10 16.5304 10 16V15M14 9C14 9.53043 13.7893 10.0391 13.4142 10.4142C13.0391 10.7893 12.5304 11 12 11H6L2 15V4C2 2.9 2.9 2 4 2H12C12.5304 2 13.0391 2.21071 13.4142 2.58579C13.7893 2.96086 14 3.46957 14 4V9Z\"/>", "key": "<path d=\"M2 17.9999V20.9999C2 21.5999 2.4 21.9999 3 21.9999H7V18.9999H10V15.9999H12L13.4 14.5999C14.7898 15.0841 16.3028 15.0822 17.6915 14.5947C19.0801 14.1071 20.2622 13.1628 21.0444 11.916C21.8265 10.6693 22.1624 9.19409 21.9971 7.73165C21.8318 6.26922 21.1751 4.90617 20.1344 3.86549C19.0937 2.8248 17.7307 2.1681 16.2683 2.00281C14.8058 1.83751 13.3306 2.17341 12.0839 2.95556C10.8372 3.7377 9.89279 4.91979 9.40525 6.30844C8.91771 7.69708 8.91585 9.21008 9.4 10.5999L2 17.9999Z\"/><path d=\"M16.5 8C16.7761 8 17 7.77614 17 7.5C17 7.22386 16.7761 7 16.5 7C16.2239 7 16 7.22386 16 7.5C16 7.77614 16.2239 8 16.5 8Z\"/>", "clip": "<path d=\"M16 4H18C18.5304 4 19.0391 4.21071 19.4142 4.58579C19.7893 4.96086 20 5.46957 20 6V20C20 20.5304 19.7893 21.0391 19.4142 21.4142C19.0391 21.7893 18.5304 22 18 22H6C5.46957 22 4.96086 21.7893 4.58579 21.4142C4.21071 21.0391 4 20.5304 4 20V6C4 5.46957 4.21071 4.96086 4.58579 4.58579C4.96086 4.21071 5.46957 4 6 4H8M12 11H16M12 16H16M8 11H8.01M8 16H8.01M9 2H15C15.5523 2 16 2.44772 16 3V5C16 5.55228 15.5523 6 15 6H9C8.44772 6 8 5.55228 8 5V3C8 2.44772 8.44772 2 9 2Z\"/>", "hist": "<path d=\"M3 12C3 13.78 3.52784 15.5201 4.51677 17.0001C5.50571 18.4802 6.91131 19.6337 8.55585 20.3149C10.2004 20.9961 12.01 21.1743 13.7558 20.8271C15.5016 20.4798 17.1053 19.6226 18.364 18.364C19.6226 17.1053 20.4798 15.5016 20.8271 13.7558C21.1743 12.01 20.9961 10.2004 20.3149 8.55585C19.6337 6.91131 18.4802 5.50571 17.0001 4.51677C15.5201 3.52784 13.78 3 12 3C9.48395 3.00947 7.06897 3.99122 5.26 5.74L3 8M8 8H3V3M12 7V12L16 14\"/>", "share": "<path d=\"M8.59009 13.51L15.4201 17.49M15.4101 6.51001L8.59009 10.49M21 5C21 6.65685 19.6569 8 18 8C16.3431 8 15 6.65685 15 5C15 3.34315 16.3431 2 18 2C19.6569 2 21 3.34315 21 5ZM9 12C9 13.6569 7.65685 15 6 15C4.34315 15 3 13.6569 3 12C3 10.3431 4.34315 9 6 9C7.65685 9 9 10.3431 9 12ZM21 19C21 20.6569 19.6569 22 18 22C16.3431 22 15 20.6569 15 19C15 17.3431 16.3431 16 18 16C19.6569 16 21 17.3431 21 19Z\"/>", "euro": "<path d=\"M4 10H16M4 14H13M19.0002 6.00003C17.5772 4.70768 15.7224 3.99427 13.8002 4.00003C12.7627 4.01308 11.7379 4.23037 10.7845 4.63949C9.83098 5.0486 8.96742 5.64153 8.24311 6.38442C7.5188 7.1273 6.94792 8.00559 6.56307 8.96913C6.17822 9.93266 5.98694 10.9626 6.00015 12C6.00015 16.4 9.50015 20 13.8002 20C15.8002 20 17.6002 19.2 19.0002 18\"/>", "gear": "<path d=\"M12.222 2H11.782C11.2515 2 10.7428 2.21071 10.3677 2.58579C9.99267 2.96086 9.78195 3.46957 9.78195 4V4.18C9.7816 4.53073 9.68901 4.87519 9.51349 5.17884C9.33797 5.48248 9.08569 5.73464 8.78195 5.91L8.35196 6.16C8.04792 6.33554 7.70303 6.42795 7.35195 6.42795C7.00088 6.42795 6.65599 6.33554 6.35195 6.16L6.20195 6.08C5.74302 5.81526 5.19779 5.74344 4.68596 5.88031C4.17412 6.01717 3.73751 6.35154 3.47196 6.81L3.25196 7.19C2.98722 7.64893 2.9154 8.19416 3.05226 8.706C3.18913 9.21783 3.52349 9.65445 3.98196 9.92L4.13196 10.02C4.43423 10.1945 4.68557 10.4451 4.86101 10.7468C5.03644 11.0486 5.12985 11.391 5.13196 11.74V12.25C5.13335 12.6024 5.04161 12.949 4.866 13.2545C4.69039 13.5601 4.43716 13.8138 4.13196 13.99L3.98196 14.08C3.52349 14.3456 3.18913 14.7822 3.05226 15.294C2.9154 15.8058 2.98722 16.3511 3.25196 16.81L3.47196 17.19C3.73751 17.6485 4.17412 17.9828 4.68596 18.1197C5.19779 18.2566 5.74302 18.1847 6.20195 17.92L6.35195 17.84C6.65599 17.6645 7.00088 17.5721 7.35195 17.5721C7.70303 17.5721 8.04792 17.6645 8.35196 17.84L8.78195 18.09C9.08569 18.2654 9.33797 18.5175 9.51349 18.8212C9.68901 19.1248 9.7816 19.4693 9.78195 19.82V20C9.78195 20.5304 9.99267 21.0391 10.3677 21.4142C10.7428 21.7893 11.2515 22 11.782 22H12.222C12.7524 22 13.2611 21.7893 13.6362 21.4142C14.0112 21.0391 14.222 20.5304 14.222 20V19.82C14.2223 19.4693 14.3149 19.1248 14.4904 18.8212C14.6659 18.5175 14.9182 18.2654 15.222 18.09L15.652 17.84C15.956 17.6645 16.3009 17.5721 16.652 17.5721C17.003 17.5721 17.3479 17.6645 17.652 17.84L17.802 17.92C18.2609 18.1847 18.8061 18.2566 19.318 18.1197C19.8298 17.9828 20.2664 17.6485 20.532 17.19L20.752 16.8C21.0167 16.3411 21.0885 15.7958 20.9516 15.284C20.8148 14.7722 20.4804 14.3356 20.022 14.07L19.872 13.99C19.5667 13.8138 19.3135 13.5601 19.1379 13.2545C18.9623 12.949 18.8706 12.6024 18.872 12.25V11.75C18.8706 11.3976 18.9623 11.051 19.1379 10.7455C19.3135 10.4399 19.5667 10.1862 19.872 10.01L20.022 9.92C20.4804 9.65445 20.8148 9.21783 20.9516 8.706C21.0885 8.19416 21.0167 7.64893 20.752 7.19L20.532 6.81C20.2664 6.35154 19.8298 6.01717 19.318 5.88031C18.8061 5.74344 18.2609 5.81526 17.802 6.08L17.652 6.16C17.3479 6.33554 17.003 6.42795 16.652 6.42795C16.3009 6.42795 15.956 6.33554 15.652 6.16L15.222 5.91C14.9182 5.73464 14.6659 5.48248 14.4904 5.17884C14.3149 4.87519 14.2223 4.53073 14.222 4.18V4C14.222 3.46957 14.0112 2.96086 13.6362 2.58579C13.2611 2.21071 12.7524 2 12.222 2Z\"/><path d=\"M12.002 15C13.6588 15 15.002 13.6569 15.002 12C15.002 10.3431 13.6588 9 12.002 9C10.3451 9 9.00195 10.3431 9.00195 12C9.00195 13.6569 10.3451 15 12.002 15Z\"/>", "award": "<path d=\"M15.477 12.8899L16.992 21.4159C17.009 21.5163 16.9949 21.6195 16.9516 21.7116C16.9084 21.8038 16.838 21.8806 16.7499 21.9317C16.6619 21.9828 16.5603 22.0058 16.4588 21.9976C16.3573 21.9894 16.2607 21.9504 16.182 21.8859L12.602 19.1989C12.4292 19.0698 12.2192 19 12.0035 19C11.7878 19 11.5778 19.0698 11.405 19.1989L7.819 21.8849C7.74032 21.9493 7.64386 21.9882 7.54249 21.9964C7.44112 22.0046 7.33967 21.9817 7.25166 21.9308C7.16365 21.8798 7.09327 21.8032 7.04991 21.7112C7.00656 21.6192 6.99228 21.5162 7.009 21.4159L8.523 12.8899M18 8C18 11.3137 15.3137 14 12 14C8.68629 14 6 11.3137 6 8C6 4.68629 8.68629 2 12 2C15.3137 2 18 4.68629 18 8Z\"/>", "check": "<path d=\"M20 6L9 17L4 12\"/>", "filter": "<path d=\"M3 6H21M7 12H17M10 18H14\"/>", "mail": "<path d=\"M22 7L13.03 12.7C12.7213 12.8934 12.3643 12.996 12 12.996C11.6357 12.996 11.2787 12.8934 10.97 12.7L2 7M4 4H20C21.1046 4 22 4.89543 22 6V18C22 19.1046 21.1046 20 20 20H4C2.89543 20 2 19.1046 2 18V6C2 4.89543 2.89543 4 4 4Z\"/>", "phone": "<path d=\"M21.9975 16.92V19.92C21.9986 20.1985 21.9416 20.4742 21.83 20.7293C21.7184 20.9845 21.5548 21.2136 21.3496 21.4019C21.1443 21.5901 20.9021 21.7335 20.6382 21.8227C20.3744 21.9119 20.0949 21.9451 19.8175 21.92C16.7403 21.5856 13.7845 20.5341 11.1875 18.85C8.77132 17.3147 6.72283 15.2662 5.18749 12.85C3.49747 10.2412 2.44573 7.27099 2.11749 4.18C2.0925 3.90347 2.12537 3.62476 2.21399 3.36162C2.30262 3.09849 2.44506 2.85669 2.63226 2.65162C2.81945 2.44655 3.0473 2.28271 3.30128 2.17052C3.55527 2.05833 3.82983 2.00026 4.10749 2H7.10749C7.5928 1.99522 8.06328 2.16708 8.43125 2.48353C8.79922 2.79999 9.03957 3.23945 9.10749 3.72C9.23411 4.68007 9.46894 5.62273 9.80749 6.53C9.94204 6.88792 9.97115 7.27691 9.8914 7.65088C9.81164 8.02485 9.62635 8.36811 9.35749 8.64L8.08749 9.91C9.51105 12.4135 11.5839 14.4864 14.0875 15.91L15.3575 14.64C15.6294 14.3711 15.9726 14.1858 16.3466 14.1061C16.7206 14.0263 17.1096 14.0555 17.4675 14.19C18.3748 14.5286 19.3174 14.7634 20.2775 14.89C20.7633 14.9585 21.2069 15.2032 21.524 15.5775C21.8412 15.9518 22.0097 16.4296 21.9975 16.92Z\"/>", "x": "<path d=\"M18 6L6 18M6 6L18 18\"/>", "pulse": "<path d=\"M22 12H19.52C19.083 11.9991 18.6577 12.1413 18.3091 12.405C17.9606 12.6686 17.708 13.0392 17.59 13.46L15.24 21.82C15.2249 21.8719 15.1933 21.9175 15.15 21.95C15.1067 21.9825 15.0541 22 15 22C14.9459 22 14.8933 21.9825 14.85 21.95C14.8067 21.9175 14.7751 21.8719 14.76 21.82L9.24 2.18C9.22485 2.12807 9.19327 2.08246 9.15 2.05C9.10673 2.01754 9.05409 2 9 2C8.94591 2 8.89327 2.01754 8.85 2.05C8.80673 2.08246 8.77515 2.12807 8.76 2.18L6.41 10.54C6.29246 10.9592 6.04138 11.3285 5.69486 11.592C5.34835 11.8555 4.92532 11.9988 4.49 12H2\"/>", "clock": "<path d=\"M12 6V12L16 14M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z\"/>", "edit": "<path d=\"M15 5L19 9M21.1739 6.81189C21.7026 6.28332 21.9997 5.56636 21.9998 4.81875C21.9999 4.07113 21.703 3.3541 21.1744 2.82539C20.6459 2.29668 19.9289 1.99961 19.1813 1.99951C18.4337 1.99942 17.7166 2.29632 17.1879 2.82489L3.84193 16.1739C3.60975 16.4054 3.43805 16.6904 3.34193 17.0039L2.02093 21.3559C1.99509 21.4424 1.99314 21.5342 2.01529 21.6217C2.03743 21.7092 2.08285 21.7891 2.14673 21.8529C2.21061 21.9167 2.29055 21.962 2.37809 21.984C2.46563 22.006 2.55749 22.0039 2.64393 21.9779L6.99693 20.6579C7.3101 20.5626 7.59511 20.392 7.82693 20.1609L21.1739 6.81189Z\"/>", "wifi": "<path d=\"M12 20H12.01M2 8.8199C4.75011 6.36013 8.31034 5.00024 12 5.00024C15.6897 5.00024 19.2499 6.36013 22 8.8199M5 12.8591C6.86929 11.0268 9.38247 10.0005 12 10.0005C14.6175 10.0005 17.1307 11.0268 19 12.8591M8.5 16.429C9.43464 15.5129 10.6912 14.9998 12 14.9998C13.3088 14.9998 14.5654 15.5129 15.5 16.429\"/>", "user": "<path d=\"M19 21V19C19 17.9391 18.5786 16.9217 17.8284 16.1716C17.0783 15.4214 16.0609 15 15 15H9C7.93913 15 6.92172 15.4214 6.17157 16.1716C5.42143 16.9217 5 17.9391 5 19V21M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z\"/>", "sparkle": "<path d=\"M19.9985 3V7M21.9985 5H17.9985M3.99854 17V19M4.99854 18H2.99854M9.93548 15.5C9.8462 15.1539 9.66581 14.8381 9.41309 14.5854C9.16037 14.3327 8.84455 14.1523 8.49848 14.063L2.36348 12.481C2.25881 12.4513 2.16668 12.3883 2.10109 12.3014C2.03549 12.2146 2 12.1088 2 12C2 11.8912 2.03549 11.7854 2.10109 11.6986C2.16668 11.6118 2.25881 11.5487 2.36348 11.519L8.49848 9.93601C8.84442 9.84681 9.16017 9.66658 9.41288 9.41404C9.66559 9.16151 9.84604 8.84589 9.93548 8.50001L11.5175 2.36501C11.5469 2.25992 11.6099 2.16735 11.6968 2.1014C11.7837 2.03545 11.8899 1.99976 11.999 1.99976C12.1081 1.99976 12.2142 2.03545 12.3012 2.1014C12.3881 2.16735 12.4511 2.25992 12.4805 2.36501L14.0615 8.50001C14.1508 8.84608 14.3311 9.1619 14.5839 9.41462C14.8366 9.66734 15.1524 9.84773 15.4985 9.93701L21.6335 11.518C21.739 11.5471 21.832 11.61 21.8983 11.6971C21.9646 11.7841 22.0005 11.8906 22.0005 12C22.0005 12.1094 21.9646 12.2159 21.8983 12.3029C21.832 12.39 21.739 12.4529 21.6335 12.482L15.4985 14.063C15.1524 14.1523 14.8366 14.3327 14.5839 14.5854C14.3311 14.8381 14.1508 15.1539 14.0615 15.5L12.4795 21.635C12.4501 21.7401 12.3871 21.8327 12.3002 21.8986C12.2132 21.9646 12.1071 22.0003 11.998 22.0003C11.8889 22.0003 11.7827 21.9646 11.6958 21.8986C11.6089 21.8327 11.5459 21.7401 11.5165 21.635L9.93548 15.5Z\"/>", "eye": "<path d=\"M2 12C2 12 5 5 12 5C19 5 22 12 22 12C22 12 19 19 12 19C5 19 2 12 2 12Z\"/><path d=\"M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z\"/>", "alert": "<path d=\"M12.0024 9V13M12.0024 17H12.0124M21.7324 18L13.7324 3.99998C13.5579 3.69218 13.305 3.43617 12.9993 3.25805C12.6936 3.07993 12.3462 2.98608 11.9924 2.98608C11.6386 2.98608 11.2911 3.07993 10.9854 3.25805C10.6798 3.43617 10.4268 3.69218 10.2524 3.99998L2.25237 18C2.07605 18.3053 1.9836 18.6519 1.98438 19.0045C1.98516 19.3571 2.07915 19.7032 2.25682 20.0078C2.43449 20.3124 2.68952 20.5646 2.99607 20.7388C3.30261 20.9131 3.64978 21.0032 4.00237 21H20.0024C20.3533 20.9996 20.6979 20.9069 21.0017 20.7313C21.3054 20.5556 21.5576 20.3031 21.7329 19.9991C21.9082 19.6951 22.0004 19.3504 22.0003 18.9995C22.0002 18.6486 21.9078 18.3039 21.7324 18Z\"/>", "target": "<path d=\"M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z\"/><path d=\"M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18Z\"/><path d=\"M12 14C13.1046 14 14 13.1046 14 12C14 10.8954 13.1046 10 12 10C10.8954 10 10 10.8954 10 12C10 13.1046 10.8954 14 12 14Z\"/>", "star": "<path d=\"M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z\"/>", "book": "<path d=\"M12 7C12 5.93913 11.5786 4.92172 10.8284 4.17157C10.0783 3.42143 9.06087 3 8 3H2V18H9C9.79565 18 10.5587 18.3161 11.1213 18.8787C11.6839 19.4413 12 20.2044 12 21M12 7V21M12 7C12 5.93913 12.4214 4.92172 13.1716 4.17157C13.9217 3.42143 14.9391 3 16 3H22V18H15C14.2044 18 13.4413 18.3161 12.8787 18.8787C12.3161 19.4413 12 20.2044 12 21\"/>", "zap": "<path d=\"M4.00341 14C3.81418 14.0006 3.62864 13.9476 3.46836 13.847C3.30809 13.7464 3.17964 13.6024 3.09796 13.4317C3.01628 13.261 2.9847 13.0706 3.00691 12.8827C3.02912 12.6947 3.10419 12.517 3.22341 12.37L13.1234 2.17C13.1977 2.08428 13.2989 2.02636 13.4104 2.00573C13.5219 1.98511 13.6371 2.00301 13.7371 2.0565C13.8371 2.11 13.916 2.1959 13.9607 2.30011C14.0055 2.40432 14.0135 2.52065 13.9834 2.63L12.0634 8.65C12.0068 8.80152 11.9878 8.96452 12.008 9.12501C12.0282 9.28549 12.0871 9.43868 12.1795 9.57143C12.2719 9.70417 12.3952 9.81251 12.5387 9.88716C12.6822 9.96181 12.8417 10.0005 13.0034 10H20.0034C20.1926 9.99935 20.3782 10.0524 20.5385 10.153C20.6987 10.2536 20.8272 10.3976 20.9089 10.5683C20.9905 10.739 21.0221 10.9294 20.9999 11.1173C20.9777 11.3053 20.9026 11.483 20.7834 11.63L10.8834 21.83C10.8091 21.9157 10.708 21.9736 10.5964 21.9943C10.4849 22.0149 10.3697 21.997 10.2697 21.9435C10.1697 21.89 10.0908 21.8041 10.0461 21.6999C10.0013 21.5957 9.99333 21.4794 10.0234 21.37L11.9434 15.35C12 15.1985 12.019 15.0355 11.9988 14.875C11.9786 14.7145 11.9198 14.5613 11.8273 14.4286C11.7349 14.2958 11.6116 14.1875 11.4681 14.1128C11.3246 14.0382 11.1652 13.9995 11.0034 14H4.00341Z\"/>", "send": "<path d=\"M11 13L2 9L22 2L15 22L11 13ZM22 2L11 13\"/>", "droplet": "<path d=\"M12 22C13.8565 22 15.637 21.2625 16.9497 19.9497C18.2625 18.637 19 16.8565 19 15C19 13 18 11.1 16 9.5C14 7.9 12.5 5.5 12 3C11.5 5.5 10 7.9 8 9.5C6 11.1 5 13 5 15C5 16.8565 5.7375 18.637 7.05025 19.9497C8.36301 21.2625 10.1435 22 12 22Z\"/>", "waves": "<path d=\"M2 6C2.6 6.5 3.2 7 4.5 7C7 7 7 5 9.5 5C12.1 5 11.9 7 14.5 7C17 7 17 5 19.5 5C20.8 5 21.4 5.5 22 6M2 12C2.6 12.5 3.2 13 4.5 13C7 13 7 11 9.5 11C12.1 11 11.9 13 14.5 13C17 13 17 11 19.5 11C20.8 11 21.4 11.5 22 12M2 18C2.6 18.5 3.2 19 4.5 19C7 19 7 17 9.5 17C12.1 17 11.9 19 14.5 19C17 19 17 17 19.5 17C20.8 17 21.4 17.5 22 18\"/>", "compass": "<path d=\"M16.24 7.76001L14.436 13.171C14.3378 13.4656 14.1724 13.7333 13.9528 13.9528C13.7333 14.1724 13.4656 14.3378 13.171 14.436L7.76001 16.24L9.56401 10.829C9.66219 10.5344 9.82762 10.2668 10.0472 10.0472C10.2668 9.82762 10.5344 9.66219 10.829 9.56401L16.24 7.76001Z\"/><path d=\"M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z\"/>", "bed": "<path d=\"M2 4V20M2 8H20C20.5304 8 21.0391 8.21071 21.4142 8.58579C21.7893 8.96086 22 9.46957 22 10V20M2 17H22M6 8V17\"/>", "cog": "<path d=\"M12 20C14.1217 20 16.1566 19.1571 17.6569 17.6569C19.1571 16.1566 20 14.1217 20 12C20 9.87827 19.1571 7.84344 17.6569 6.34315C16.1566 4.84285 14.1217 4 12 4M12 20C9.87827 20 7.84344 19.1571 6.34315 17.6569C4.84285 16.1566 4 14.1217 4 12M12 20V22M12 4C9.87827 4 7.84344 4.84285 6.34315 6.34315C4.84285 7.84344 4 9.87827 4 12M12 4V2M4 12H2M14 12C14 12.5304 13.7893 13.0391 13.4142 13.4142C13.0391 13.7893 12.5304 14 12 14C11.4696 14 10.9609 13.7893 10.5858 13.4142C10.2107 13.0391 10 12.5304 10 12C10 11.4696 10.2107 10.9609 10.5858 10.5858C10.9609 10.2107 11.4696 10 12 10C12.5304 10 13.0391 10.2107 13.4142 10.5858C13.7893 10.9609 14 11.4696 14 12ZM14 12H22M17 20.6599L16 18.9299M11 10.2701L7 3.34009M20.6602 17L18.9302 16M3.33984 7L5.06984 8M20.6602 7L18.9302 8M3.33984 17L5.06984 16M17 3.34009L16 5.07009M11 13.73L7 20.66\"/>", "doorc": "<path d=\"M18 20V6C18 5.46957 17.7893 4.96086 17.4142 4.58579C17.0391 4.21071 16.5304 4 16 4H8C7.46957 4 6.96086 4.21071 6.58579 4.58579C6.21071 4.96086 6 5.46957 6 6V20M2 20H22M14 12V12.01\"/>", "dooro": "<path d=\"M13 4H16C16.5304 4 17.0391 4.21071 17.4142 4.58579C17.7893 4.96086 18 5.46957 18 6V20M2 20H5M5 20L11.758 21.689C11.9054 21.7257 12.0592 21.7284 12.2078 21.6968C12.3564 21.6653 12.4958 21.6003 12.6155 21.5068C12.7352 21.4133 12.8321 21.2938 12.8987 21.1573C12.9653 21.0207 13 20.8708 13 20.719V4.56195C12.9998 4.25813 12.9304 3.95735 12.797 3.68437C12.6637 3.41138 12.4699 3.17237 12.2303 2.98547C11.9908 2.79857 11.7118 2.66869 11.4146 2.60571C11.1174 2.54272 10.8098 2.54828 10.515 2.62195L6.515 3.62195C6.08232 3.73011 5.69821 3.97978 5.42371 4.33128C5.1492 4.68279 5.00007 5.11596 5 5.56195V20ZM13 20H22M10 12V12.01\"/>", "plug": "<path d=\"M2 22L5 19M7.5 13.5L10 11M10.5 16.5L13 14M18 3L14 7H20L16 11M6.30003 20.3C6.523 20.5237 6.78794 20.7013 7.07967 20.8224C7.37139 20.9435 7.68416 21.0059 8.00003 21.0059C8.31591 21.0059 8.62867 20.9435 8.9204 20.8224C9.21212 20.7013 9.47706 20.5237 9.70003 20.3L12 18L6.00003 12L3.70003 14.3C3.47629 14.523 3.29876 14.7879 3.17763 15.0796C3.05649 15.3714 2.99414 15.6841 2.99414 16C2.99414 16.3159 3.05649 16.6286 3.17763 16.9204C3.29876 17.2121 3.47629 17.477 3.70003 17.7L6.30003 20.3Z\"/>", "unplug": "<path d=\"M19 5L22 2M2 22L5 19M7.5 13.5L10 11M10.5 16.5L13 14M6.30003 20.3C6.523 20.5237 6.78794 20.7013 7.07967 20.8224C7.37139 20.9435 7.68416 21.0059 8.00003 21.0059C8.31591 21.0059 8.62867 20.9435 8.9204 20.8224C9.21212 20.7013 9.47706 20.5237 9.70003 20.3L12 18L6.00003 12L3.70003 14.3C3.47629 14.523 3.29876 14.7879 3.17763 15.0796C3.05649 15.3714 2.99414 15.6841 2.99414 16C2.99414 16.3159 3.05649 16.6286 3.17763 16.9204C3.29876 17.2121 3.47629 17.477 3.70003 17.7L6.30003 20.3ZM12 6.00003L18 12L20.3 9.70003C20.5237 9.47706 20.7013 9.21212 20.8224 8.9204C20.9435 8.62867 21.0059 8.31591 21.0059 8.00003C21.0059 7.68416 20.9435 7.37139 20.8224 7.07967C20.7013 6.78794 20.5237 6.523 20.3 6.30003L17.7 3.70003C17.477 3.47629 17.2121 3.29876 16.9204 3.17763C16.6286 3.05649 16.3159 2.99414 16 2.99414C15.6841 2.99414 15.3714 3.05649 15.0796 3.17763C14.7879 3.29876 14.523 3.47629 14.3 3.70003L12 6.00003Z\"/>", "batlow": "<path d=\"M22 11V13M6 11V13M4 7H16C17.1046 7 18 7.89543 18 9V15C18 16.1046 17.1046 17 16 17H4C2.89543 17 2 16.1046 2 15V9C2 7.89543 2.89543 7 4 7Z\"/>", "batwarn": "<path d=\"M14 7H16C16.5304 7 17.0391 7.21071 17.4142 7.58579C17.7893 7.96086 18 8.46957 18 9V15C18 16 17 17 16 17H14M6 7H4C3.46957 7 2.96086 7.21071 2.58579 7.58579C2.21071 7.96086 2 8.46957 2 9V15C2 16 3 17 4 17H6M22 11V13M10 7V13M10 17V17.01\"/>", "batfull": "<path d=\"M22 11V13M6 11V13M10 11V13M14 11V13M4 7H16C17.1046 7 18 7.89543 18 9V15C18 16.1046 17.1046 17 16 17H4C2.89543 17 2 16.1046 2 15V9C2 7.89543 2.89543 7 4 7Z\"/>", "batmed": "<path d=\"M22 11V13M6 11V13M10 11V13M4 7H16C17.1046 7 18 7.89543 18 9V15C18 16.1046 17.1046 17 16 17H4C2.89543 17 2 16.1046 2 15V9C2 7.89543 2.89543 7 4 7Z\"/>", "sun": "<path d=\"M12 2V4M12 20V22M4.93018 4.92993L6.34018 6.33993M17.6602 17.6599L19.0702 19.0699M2 12H4M20 12H22M6.34018 17.6599L4.93018 19.0699M19.0702 4.92993L17.6602 6.33993M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z\"/>", "sundim": "<path d=\"M12 4H12.01M20 12H20.01M12 20H12.01M4 12H4.01M17.6572 6.34302H17.6672M17.6572 17.657H17.6672M6.34277 17.657H6.35277M6.34277 6.34302H6.35277M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z\"/>", "flame": "<path d=\"M8.5 14.5C9.16304 14.5 9.79893 14.2366 10.2678 13.7678C10.7366 13.2989 11 12.663 11 12C11 10.62 10.5 10 10 9C8.928 6.857 9.776 4.946 12 3C12.5 5.5 14 7.9 16 9.5C18 11.1 19 13 19 15C19 15.9193 18.8189 16.8295 18.4672 17.6788C18.1154 18.5281 17.5998 19.2997 16.9497 19.9497C16.2997 20.5998 15.5281 21.1154 14.6788 21.4672C13.8295 21.8189 12.9193 22 12 22C11.0807 22 10.1705 21.8189 9.32122 21.4672C8.47194 21.1154 7.70026 20.5998 7.05025 19.9497C6.40024 19.2997 5.88463 18.5281 5.53284 17.6788C5.18106 16.8295 5 15.9193 5 15C5 13.847 5.433 12.706 6 12C6 12.663 6.26339 13.2989 6.73223 13.7678C7.20107 14.2366 7.83696 14.5 8.5 14.5Z\"/>", "person": "<path d=\"M9 20L12 14M12 14L15 20M12 14V10M6 8L12 10M12 10L18 8M13 5C13 5.55228 12.5523 6 12 6C11.4477 6 11 5.55228 11 5C11 4.44772 11.4477 4 12 4C12.5523 4 13 4.44772 13 5Z\"/>", "fuel": "<path d=\"M3 22H15M4 9H14M14 22V4C14 3.46957 13.7893 2.96086 13.4142 2.58579C13.0391 2.21071 12.5304 2 12 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V22M14 13H16C16.5304 13 17.0391 13.2107 17.4142 13.5858C17.7893 13.9609 18 14.4696 18 15V17C18 17.5304 18.2107 18.0391 18.5858 18.4142C18.9609 18.7893 19.4696 19 20 19C20.5304 19 21.0391 18.7893 21.4142 18.4142C21.7893 18.0391 22 17.5304 22 17V9.83C22.0002 9.56609 21.9482 9.30474 21.8469 9.06103C21.7457 8.81732 21.5972 8.59606 21.41 8.41L18 5\"/>", "gauge": "<path d=\"M12 14L16 10M3.34 19C2.46222 17.4798 2.00007 15.7553 2 13.9999C1.99993 12.2445 2.46195 10.52 3.33962 8.99973C4.21729 7.47948 5.47967 6.21705 6.99989 5.33932C8.52011 4.4616 10.2446 3.99951 12 3.99951C13.7554 3.99951 15.4799 4.4616 17.0001 5.33932C18.5203 6.21705 19.7827 7.47948 20.6604 8.99973C21.538 10.52 22.0001 12.2445 22 13.9999C21.9999 15.7553 21.5378 17.4798 20.66 19\"/>", "thermo": "<path d=\"M14 4V14.54C14.7626 14.9803 15.3586 15.6599 15.6955 16.4734C16.0325 17.2869 16.0916 18.1888 15.8637 19.0394C15.6358 19.8899 15.1336 20.6415 14.435 21.1775C13.7365 21.7136 12.8805 22.0041 12 22.0041C11.1195 22.0041 10.2635 21.7136 9.56496 21.1775C8.86638 20.6415 8.3642 19.8899 8.1363 19.0394C7.9084 18.1888 7.96752 17.2869 8.30448 16.4734C8.64145 15.6599 9.23743 14.9803 10 14.54V4C10 3.46957 10.2107 2.96086 10.5858 2.58579C10.9609 2.21071 11.4696 2 12 2C12.5304 2 13.0391 2.21071 13.4142 2.58579C13.7893 2.96086 14 3.46957 14 4Z\"/>", "shield": "<path d=\"M9 12L11 14L15 10M20 13C20 18 16.5 20.5 12.34 21.95C12.1222 22.0238 11.8855 22.0202 11.67 21.94C7.5 20.5 4 18 4 13V5.99996C4 5.73474 4.10536 5.48039 4.29289 5.29285C4.48043 5.10532 4.73478 4.99996 5 4.99996C7 4.99996 9.5 3.79996 11.24 2.27996C11.4519 2.09896 11.7214 1.99951 12 1.99951C12.2786 1.99951 12.5481 2.09896 12.76 2.27996C14.51 3.80996 17 4.99996 19 4.99996C19.2652 4.99996 19.5196 5.10532 19.7071 5.29285C19.8946 5.48039 20 5.73474 20 5.99996V13Z\"/>"};
I.list='<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>';
I.board='<rect x="3" y="4" width="5" height="16" rx="1.5"/><rect x="10" y="4" width="5" height="11" rx="1.5"/><rect x="17" y="4" width="4" height="7" rx="1.5"/>';
const ic=(n,s=20,w=1.5)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w>=2.2?2:1.5}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]||I.info}</svg>`;

const NEW='<span class="chip c-new">Nouveau</span>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=(v,d=0)=>Number(v).toLocaleString('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});

/* ======================= Métiers ======================= */
const ROLES=[
  {id:'directeur',l:'Directeur',i:'award',d:'Vue d’ensemble de la concession : activité, état du parc, alertes et ventes que les capteurs font apparaître.'},
  {id:'commercial',l:'Commercial',i:'euro',d:'Vos ventes, vos clients, et les ventes que les capteurs repèrent pour vous (batterie usée, bateau mal équipé…).'},
  {id:'technicien',l:'Technicien',i:'pulse',d:'Les alertes capteurs en cours, bateau par bateau, et l’état des boîtiers pour diagnostiquer à distance.'},
  {id:'atelier',l:'Atelier',i:'gear',d:'Les entretiens à prévoir d’après les heures moteur, le planning et la charge de l’atelier.'}
];
const roleOf=id=>ROLES.find(r=>r.id===id);

/* ======================= Données d'exemple ======================= */
const S = {
  user:(()=>{try{return localStorage.getItem('sp-user')||'directeur'}catch(e){return 'directeur'}})(),
  cview:(()=>{try{return localStorage.getItem('sp-cview')||'cartes'}catch(e){return 'cartes'}})(),
  role:(()=>{try{const u=localStorage.getItem('sp-user')||'directeur';return u}catch(e){return 'directeur'}})(),
  cb:'b2', capOnlyMine:false, q:'', fam:'',
  tasks:[
    {id:'t1',kind:'insp',title:'Faire le « Contrôle à 1 an » de Test Boat',ctx:'Prévu avant le 27/08/2026',late:true,go:'#bateaux',boat:'b3',done:false},
    {id:'t2',kind:'stock',title:'Déclarer le stock et régulariser 8 bateaux',ctx:'Déclaration de novembre · 3 réponses déjà préparées',go:'#stock',done:false},
    {id:'t3',kind:'msg',title:'Répondre à Jean Teste',ctx:'Reçu il y a 3 h. Répondre ?',nudge:true,go:'#messages',done:false},
    {id:'t4',kind:'box',title:'Activer le boîtier de Princess 3',ctx:'Étape 4 sur 5 de la mise en service',go:'#bateaux',boat:'b1',done:false},
    {id:'t5',kind:'client',title:'Relancer Edouard Gatouillat',ctx:'Consentement Insight manquant · Princess 1',go:'#clients',done:true}
  ],
  boats:[
    {id:'b1',name:'Princess 3',owner:'killian hocquet',status:'Mise en service',brand:'P',hin:'FR-BEN3K401G526',order:'CMD-24-0612',steps:[true,true,true,false,false]},
    {id:'b2',name:'Princess 2',owner:'Jean Teste',status:'Vendu',brand:'P',notif:3,hin:'FR-PRI2B114H526',order:'63871'},
    {id:'b3',name:'Test Boat',owner:'Jane Doe',status:'Vendu',brand:'T',insp:'Contrôle à 1 an en retard',hin:'FR-CNBZW121J122',order:'64090'},
    {id:'b4',name:'Fastkiti',owner:'killian hocquet',status:'Vendu',brand:'C',hin:'FR-CNB45F902K526',order:'62214'},
    {id:'b5',name:'Virtual Customer Test Boat',owner:'Test A',status:'Mise en service',brand:'K',steps:[true,true,false,false,false]},
    {id:'b6',name:'Princess 1',owner:'Edouard Gatouillat',status:'Vendu',brand:'S',notif:3,hin:'FR-PRI1A087G526',order:'61540'},
    {id:'b7',name:'Mate (Simulation 22)',owner:'Ronan Leroy',status:'Vendu',brand:'M',hin:'FR-JEA22M310L526',order:'63002'}
  ],
  sel:'b1',
  convs:[
    {id:'c1',name:'Jean Teste',boat:'Princess 2',bid:'b2',last:'Bonjour, une alerte batterie s’affiche depuis ce matin…',ago:'il y a 3 h',date:'10:12',unread:true,wait:'3 h',msgs:[
      {me:false,t:'Bonjour, une alerte batterie s’affiche depuis ce matin sur l’app. Est-ce que je dois m’inquiéter ?',h:'10:12'}]},
    {id:'c2',name:'Jane Doe',boat:'Test Boat',bid:'b3',last:'Vous : Parfait, on vous attend jeudi à 9 h.',ago:'hier',date:'hier',msgs:[
      {me:false,t:'Bonjour, je peux passer pour le contrôle à 1 an la semaine prochaine ?',h:'Hier 16:02'},
      {me:true,t:'Bonjour Jane, oui bien sûr. Jeudi 9 h vous convient ?',h:'Hier 16:40',rt:'38 min'},
      {me:false,t:'Oui très bien.',h:'Hier 17:05'},
      {me:true,t:'Parfait, on vous attend jeudi à 9 h.',h:'Hier 17:10',rt:'5 min'}]},
    {id:'c3',name:'Ronan Leroy',boat:'Mate (Simulation 22)',bid:'b7',last:'Vous : Le devis est dans vos documents.',ago:'lun.',date:'lun.',msgs:[
      {me:false,t:'Vous avez pu préparer le devis pour l’hivernage ?',h:'Lun. 09:20'},
      {me:true,t:'Le devis est dans vos documents.',h:'Lun. 10:35',rt:'1 h 15'}]},
    {id:'c4',name:'Test A',boat:'Virtual Customer Test Boat',bid:'b5',last:'',ago:'',date:'',msgs:[]},
    {id:'c5',name:'Edouard Gatouillat',boat:'Princess 1',bid:'b6',last:'',ago:'',date:'',msgs:[]},
    {id:'c6',name:'killian hocquet',boat:'Fastkiti',bid:'b4',last:'Vous : Le boîtier a bien repris le réseau.',ago:'26 août',date:'26 août',msgs:[
      {me:false,t:'Je ne vois plus mon bateau dans l’app depuis ce midi.',h:'26 août 12:40'},
      {me:true,t:'Le boîtier a bien repris le réseau.',h:'26 août 16:05',rt:'3 h 25'}]}
  ],
  conv:'c1',
  showOwners:false
};
const sel=()=>S.boats.find(b=>b.id===S.sel);
const boat=id=>S.boats.find(b=>b.id===id);

/* ---------- Séries capteurs : 7 jours, une valeur par heure (mer. 4 0 h → mar. 10 14 h) ---------- */
const DAYS=['mer. 4','jeu. 5','ven. 6','sam. 7','dim. 8','lun. 9','mar. 10'];
const NOWH=6*24+14;
const hourLabel=i=>`${DAYS[Math.floor(i/24)]} · ${i%24} h`;
function rng(seed){return()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646}}
function series(seed,f){const r=rng(seed);const a=[];for(let i=0;i<=NOWH;i++)a.push(f(i,r()));return a}
const sun=i=>Math.max(0,Math.sin(((i%24)-7)/12*Math.PI));
const CUT=NOWH-20; // Princess 2 : prise de quai débranchée lundi 18 h
const SER={
  b2:{batt:series(11,(i,r)=>i<CUT?12.72+.12*sun(i)+(r-.5)*.05:12.62-(i-CUT)*.061+(r-.5)*.03),
      hum:series(12,(i,r)=>64+2*Math.sin(i/24*2*Math.PI)+(r-.5)*1.6),
      pres:series(13,(i,r)=>1019-Math.max(0,i-96)*.19+(r-.5)*.5)},
  b3:{batt:series(21,(i,r)=>12.38+.14*sun(i)+(r-.5)*.05),
      hum:series(22,(i,r)=>60+2*Math.sin(i/24*2*Math.PI)+(r-.5)*1.4),
      pres:series(23,(i,r)=>1020-Math.max(0,i-96)*.18+(r-.5)*.5)},
  b4:{batt:series(31,(i,r)=>12.6+.12*sun(i)+(r-.5)*.05).slice(0,NOWH-1),
      hum:series(32,(i,r)=>63+2*Math.sin(i/24*2*Math.PI)+(r-.5)*1.4).slice(0,NOWH-1),
      pres:series(33,(i,r)=>1018-Math.max(0,i-96)*.18+(r-.5)*.5).slice(0,NOWH-1)},
  b6:{batt:series(41,(i,r)=>12.66+.18*sun(i)+(r-.5)*.05),
      hum:series(42,(i,r)=>69.5+i/NOWH*11+1.6*Math.sin(i/24*2*Math.PI)+(r-.5)*1.2),
      pres:series(43,(i,r)=>1019-Math.max(0,i-96)*.2+(r-.5)*.5)},
  b7:{batt:series(51,(i,r)=>12.74+.1*sun(i)+(r-.5)*.05),
      hum:series(52,(i,r)=>57+2*Math.sin(i/24*2*Math.PI)+(r-.5)*1.4),
      pres:series(53,(i,r)=>1019-Math.max(0,i-96)*.19+(r-.5)*.5)}
};
const last=a=>a[a.length-1];

/* ---------- Valeurs actuelles par bateau (bateaux avec boîtier actif) ---------- */
const V={
  b2:{battS:last(SER.b2.batt),soc:22,soh:88,battM:12.5,quai:false,eh:186,next:250,et:81,op:3.6,cale:false,porte:false,mvt:false,fumee:false,carb:64,cap:400,eau:40,noires:35,hum:last(SER.b2.hum),tc:15,pres:last(SER.b2.pres),gsm:4,hubB:100,sat:9,lastSeen:'il y a 4 min',
      since:{battS:'depuis ce matin 6 h',quai:'depuis lundi 18 h'}},
  b3:{battS:last(SER.b3.batt),soc:71,soh:62,battM:12.6,quai:true,eh:412,next:500,et:83,op:3.4,cale:false,porte:false,mvt:false,carb:30,cap:300,eau:75,noires:10,hum:last(SER.b3.hum),tc:16,pres:last(SER.b3.pres),gsm:3,hubB:96,sat:8,lastSeen:'il y a 6 min',
      since:{battS:'mesuré le 2 nov.'}},
  b4:{battS:last(SER.b4.batt),soc:84,soh:94,battM:12.7,quai:true,eh:98,next:100,et:79,op:3.7,porte:false,carb:55,cap:180,eau:60,hum:last(SER.b4.hum),tc:15,pres:last(SER.b4.pres),gsm:1,hubB:78,sat:5,lastSeen:'il y a 2 h 10',
      since:{gsm:'depuis 12 h 05',eh:'à la dernière sortie, dim. 8'}},
  b6:{battS:last(SER.b6.batt),soc:90,soh:91,battM:12.8,quai:true,sol:45,solE:310,eh:132,next:250,et:80,op:3.8,cale:false,mvt:false,fumee:false,carb:80,cap:500,eau:20,noires:15,hum:last(SER.b6.hum),tc:9,pres:last(SER.b6.pres),gsm:4,hubB:100,sat:10,lastSeen:'il y a 3 min',
      since:{hum:'en hausse depuis mercredi'}},
  b7:{battS:last(SER.b7.batt),soc:93,soh:90,battM:12.8,quai:true,eh:247,next:250,et:82,op:3.5,cale:false,porte:false,carb:45,cap:250,eau:65,noires:5,hum:last(SER.b7.hum),tc:14,pres:last(SER.b7.pres),gsm:4,hubB:100,sat:9,lastSeen:'il y a 5 min',
      since:{eh:'à la dernière sortie, sam. 7'}}
};
const NOBOX={b1:'Boîtier installé, pas encore activé (étape 4 de la mise en service).',b5:'Boîtier pas encore installé.'};
const online=id=>V[id]&&V[id].gsm>1;

/* ---------- Appareils : ce que la concession voit, regroupé par appareil ---------- */
const FAM={
  securite:{t:'Sécurité et surveillance',roles:['technicien','directeur','commercial']},
  batteries:{t:'Batteries et électricité',roles:['technicien','atelier','commercial']},
  moteur:{t:'Moteur et carburant',roles:['atelier','technicien','commercial']},
  reservoirs:{t:'Réservoirs et eau',roles:['atelier','technicien']},
  navigation:{t:'Navigation et position',roles:['technicien']},
  meteo:{t:'Météo et environnement',roles:['technicien','directeur']},
  confort:{t:'Confort et éclairage',roles:['technicien','commercial']},
  boitier:{t:'Le boîtier Seanapps et ses connexions',roles:['technicien']},
  verifier:{t:'À vérifier',roles:['technicien']}
};
const ST_OK=t=>['ok',t];
const DEV=[
  {k:'battS',fam:'batteries',n:'Batterie de service',raw:['Service Battery','State of Charge','State of Health'],ser:'batt',
   what:'La batterie de la vie à bord : lumières, frigo, pompes (dont la pompe de cale).',
   main:v=>nf(v.battS,1)+' V',gauge:v=>v.soc,
   subs:v=>[['Charge',v.soc+' %'],['Santé (usure)',v.soh+' %']],
   st:v=>v.battS<11.8?['crit','Presque vide : la pompe de cale peut s’arrêter']:v.battS<12.2?['warn','Faible']:v.soh<70?['warn','Batterie usée ('+v.soh+' %)']:ST_OK('Bien chargée'),
   why:{directeur:'Première cause d’alerte du parc sur 90 jours.',commercial:'Santé sous 70 % : proposer une batterie neuve.',technicien:'Sous 11,8 V : appeler le client, vérifier le courant de quai.',atelier:'Santé sous 70 % : prévoir le remplacement à la prochaine visite.'}},
  {k:'battM',fam:'batteries',n:'Batterie moteur',raw:['Engine Voltage'],
   what:'La batterie qui démarre le moteur, comme celle d’une voiture.',
   main:v=>nf(v.battM,1)+' V',subs:()=>[],
   st:v=>v.battM<12.2?['warn','Risque de ne pas démarrer']:ST_OK('Démarrage assuré'),
   why:{technicien:'Sous 12,2 V, le moteur risque de ne pas démarrer.',atelier:'À tester avant chaque remise à l’eau.'}},
  {k:'quai',fam:'batteries',n:'Prise de quai',raw:['Shore Power','Shore power 1 voltage','Shore power 1 frequency'],
   what:'Le bateau est-il branché à la borne électrique du ponton ?',
   main:v=>v.quai?'Branché':'Débranché',
   subs:v=>[['Tension',v.quai?'229 V':'0 V'],['Fréquence',v.quai?'50 Hz':'—']],
   st:v=>v.quai?ST_OK('Courant du port reçu'):['warn','Courant du port coupé : les batteries se vident'],
   why:{technicien:'Coupure : prévenir la capitainerie ou le client.',directeur:'Une coupure non vue, c’est un client mécontent.',commercial:'Argument de vente du capteur de prise de quai.'}},
  {k:'sol',fam:'batteries',n:'Panneaux solaires',raw:['Solar Power','Solar Energy'],
   what:'Ce que produisent les panneaux en ce moment, et sur la journée.',
   main:v=>v.sol+' W',subs:v=>[['Énergie du jour',nf(v.solE)+' Wh']],
   st:()=>ST_OK('Produit normalement'),why:{technicien:'Production nulle en plein jour : régulateur à vérifier.'}},
  {k:'eh',fam:'moteur',n:'Moteur',raw:['Engine Hours','Engine Temperature','Oil Pressure'],
   what:'Le compteur d’heures dit quand faire la révision, comme le kilométrage d’une voiture.',
   main:v=>nf(v.eh)+' h',gauge:v=>Math.min(100,v.eh/v.next*100),
   subs:v=>[['Prochaine révision',nf(v.next)+' h'],['Température (dernière sortie)',v.et+' °C'],['Pression d’huile',nf(v.op,1)+' bar']],
   st:v=>v.next-v.eh<=10?['warn','Révision dans '+(v.next-v.eh)+' h']:ST_OK('Révision dans '+(v.next-v.eh)+' h'),
   why:{atelier:'Moins de 10 h avant la révision : planifier un créneau.',commercial:'Révision proche : proposer un contrat d’entretien.',technicien:'Surchauffe ou chute d’huile : alerte immédiate.',directeur:'Les révisions viennent d’ici : c’est du travail pour l’atelier.'}},
  {k:'carb',fam:'moteur',n:'Carburant',raw:['Fuel Level'],
   what:'La jauge du réservoir de carburant.',
   main:v=>v.carb+' %',gauge:v=>v.carb,subs:v=>[['Environ',nf(v.carb*v.cap/100)+' L sur '+v.cap+' L']],
   st:v=>v.carb<15?['warn','Réservoir presque vide']:ST_OK('Niveau correct'),
   why:{atelier:'Pour l’hivernage, un réservoir plein limite la condensation.'}},
  {k:'cale',fam:'securite',n:'Eau dans la cale',raw:['Bilge sensor'],
   what:'Détecte l’eau qui s’accumule au fond du bateau, sous le plancher.',
   main:v=>v.cale?'Eau détectée':'Sec',subs:()=>[],
   st:v=>v.cale?['crit','Possible voie d’eau']:ST_OK('Rien à signaler'),
   why:{technicien:'Alerte : intervenir le jour même.',directeur:'Le capteur le plus important pour le propriétaire.',commercial:'Pas installé ? C’est la première vente à proposer.'}},
  {k:'porte',fam:'securite',n:'Porte de cabine',raw:['Door','Capteur de porte - Signal strength'],
   what:'Un aimant sur la porte : il signale toute ouverture.',
   main:v=>v.porte?'Ouverte':'Fermée',subs:()=>[['Pile','80 %'],['Signal Bluetooth','−62 dBm, bon']],
   st:v=>v.porte?['warn','Ouverte bateau vide']:ST_OK('Fermée'),
   why:{technicien:'Ouverture bateau vide : intrusion possible.',commercial:'Se vend avec le détecteur de mouvement.'}},
  {k:'mvt',fam:'securite',n:'Détecteur de mouvement',raw:['Motion Sensor'],
   what:'Détecte une présence dans la cabine, comme une alarme de maison.',
   main:v=>v.mvt?'Mouvement':'Aucun mouvement',subs:()=>[],
   st:v=>v.mvt?['crit','Présence à bord']:ST_OK('Rien à signaler'),why:{technicien:'Présence à bord bateau vide : prévenir le client.'}},
  {k:'fumee',fam:'securite',n:'Détecteur de fumée',raw:['Smoke Detector'],
   what:'Comme le détecteur de fumée d’une maison.',
   main:v=>v.fumee?'Fumée':'Pas de fumée',subs:()=>[],
   st:v=>v.fumee?['crit','Alerte incendie']:ST_OK('Rien à signaler'),why:{technicien:'Alerte incendie : appeler le port immédiatement.'}},
  {k:'eau',fam:'reservoirs',n:'Eau douce',raw:['Fresh Water Level'],
   what:'L’eau propre pour l’évier et la douche.',
   main:v=>v.eau+' %',gauge:v=>v.eau,subs:()=>[],
   st:()=>ST_OK('Niveau correct'),why:{atelier:'À vidanger avant l’hivernage (gel).'}},
  {k:'noires',fam:'reservoirs',n:'Eaux noires (toilettes)',raw:['Black water Level'],
   what:'Le réservoir des toilettes, à vider au port.',
   main:v=>v.noires+' %',gauge:v=>v.noires,subs:()=>[],
   st:v=>v.noires>80?['warn','Presque plein']:ST_OK('Niveau correct'),why:{atelier:'À vider avant la sortie de l’eau.'}},
  {k:'hum',fam:'meteo',n:'Humidité cabine',raw:['Humidity','Temperature'],ser:'hum',
   what:'Trop d’humidité fait apparaître de la moisissure, surtout l’hiver.',
   main:v=>nf(v.hum)+' %',gauge:v=>v.hum,subs:v=>[['Température cabine',v.tc+' °C']],
   st:v=>v.hum>75?['warn','Trop humide : risque de moisissure']:ST_OK('Air sain'),
   why:{technicien:'Au-dessus de 75 % : aérer ou installer un déshumidificateur.',commercial:'Humidité haute : proposer déshumidificateur ou hivernage.',directeur:'Signal utile pour vendre les hivernages.'}},
  {k:'pres',fam:'meteo',n:'Pression atmosphérique',raw:['Atmospheric Pressure'],ser:'pres',
   what:'Comme un baromètre : si elle baisse vite, le mauvais temps arrive.',
   main:v=>nf(v.pres)+' hPa',subs:()=>[['Sur 24 h','en baisse de 5 hPa']],
   st:()=>ST_OK('Vent annoncé, rien d’urgent'),why:{technicien:'Baisse rapide : vérifier les amarres des bateaux au port.',directeur:'Coup de vent annoncé : prévenir l’équipe du port.'}},
  {k:'gsm',fam:'boitier',n:'Boîtier Seanapps',raw:['GSM Signal strength','Hub Battery','GPS Satellites'],
   what:'Le boîtier envoie les valeurs par le réseau mobile. Sans réseau, plus de nouvelles.',
   main:v=>v.gsm+' / 5 barres',subs:v=>[['Dernier envoi',v.lastSeen],['Batterie du boîtier',v.hubB+' %'],['Satellites GPS',v.sat]],
   st:v=>v.gsm<=1?['warn','Réseau faible : données en retard']:ST_OK('Données à jour'),
   why:{technicien:'Données en retard : vérifier l’antenne ou l’emplacement au port.',directeur:'Un boîtier hors ligne ne protège plus le bateau.'}}
];
function devicesOf(id){const v=V[id];if(!v)return[];return DEV.filter(d=>v[d.k]!==undefined).map(d=>({...d,s:d.st(v)}))}
function alerts(){
  const out=[];
  S.boats.forEach(b=>{const sea=typeof atSea==='function'&&V[b.id]&&atSea(b.id);devicesOf(b.id).forEach(d=>{if(d.s[0]!=='ok'&&!(sea&&!URG.has(d.k)))out.push({b,d,sev:d.s[0],txt:d.s[1],val:d.main(V[b.id]),since:(V[b.id].since||{})[d.k]||''})})});
  return out.sort((a,b)=>(a.sev==='crit'?0:1)-(b.sev==='crit'?0:1));
}
function boatState(id){if(!V[id])return'off';const s=devicesOf(id).map(d=>d.s[0]);return s.includes('crit')?'crit':s.includes('warn')?'warn':'ok'}

/* ---------- Les 169 capteurs de la liste ---------- */
const SENSORS=[["AC Input Voltage", "voltage_volts", "batteries", "Tension du courant de quai", "La tension qui arrive de la borne du port, normalement environ 230 V comme une prise de maison."], ["AC Output Voltage", "voltage_volts", "batteries", "Convertisseur (onduleur)", "Le convertisseur transforme le 12 V des batteries en 230 V pour les prises à bord. On voit s'il marche et quelle tension il donne."], ["Actual Temperature", "temperature_kelvin", "meteo", "Température de l'air", "La température dehors ou dans la cabine."], ["Aft Door", "boolean_open", "securite", "Porte ou trappe ouverte", "Un contact sur une porte, une porte arrière ou un hublot/trappe. Il dit si c'est ouvert ou fermé."], ["Air cond", "boolean_connected", "confort", "Climatisation", "Indique si la climatisation est branchée ou allumée."], ["Air pressure", "pressure_mbar", "meteo", "Pression atmosphérique", "La pression de l'air, comme sur un baromètre. Si elle baisse vite, le mauvais temps arrive. Le boîtier Océano Vox apparaît deux fois dans la liste, avec et sans accent."], ["Alarme de incêndio ou inundação", "boolean_activated", "securite", "Alarme incendie ou inondation", "Une alarme qui se déclenche en cas de feu ou d'inondation (nom en portugais). La liste précise : valeur 0 ou 1."], ["Alternator Potential", "voltage_volts", "batteries", "Alternateur", "L'alternateur recharge les batteries quand le moteur tourne, comme une dynamo de vélo. On mesure la tension qu'il produit."], ["Altitude", "length_meters", "navigation", "Altitude", "L'altitude donnée par le GPS. Sur un bateau, elle reste proche de 0 m. La liste note d'ailleurs qu'il faudrait relier les valeurs qui viennent du même capteur."], ["Atmospheric Pressure", "pressure_hpa", "meteo", "Pression atmosphérique", "La pression de l'air, comme sur un baromètre. Si elle baisse vite, le mauvais temps arrive. Le boîtier Océano Vox apparaît deux fois dans la liste, avec et sans accent."], ["AWA", "angle_radians", "meteo", "Vent apparent", "Le vent ressenti sur le bateau quand il avance : son angle (AWA) et sa vitesse (AWS). C'est comme le vent qu'on sent à vélo."], ["AWS", "speed_mps", "meteo", "Vent apparent", "Le vent ressenti sur le bateau quand il avance : son angle (AWA) et sa vitesse (AWS). C'est comme le vent qu'on sent à vélo."], ["Battery Board Current", "current_ampere", "batteries", "Courant électrique", "La quantité d'électricité qui entre ou sort de la batterie, en ampères. Positif = elle se recharge, négatif = elle se vide."], ["Battery board state of charge", "relative_percentage", "batteries", "Charge de la batterie", "La jauge de la batterie, comme sur un téléphone. Quatre noms différents pour la même idée."], ["Battery Board Temperature", "temperature_kelvin", "batteries", "Température des batteries", "Une batterie trop chaude s'abîme et peut devenir dangereuse."], ["Battery Voltage", "voltage_volts", "batteries", "Tension d'une batterie", "La tension (en volts) d'une batterie, sans préciser laquelle. Plus la tension est haute, plus la batterie est chargée."], ["Bewegungsmelder", "boolean_activated", "securite", "Détecteur de mouvement", "Détecte une présence dans la cabine, comme une alarme de maison. « Bewegungsmelder » est le même capteur en allemand."], ["Bilge sensor", "boolean_activated", "securite", "Eau dans la cale", "La cale est le fond du bateau, sous le plancher. Ce capteur détecte si de l'eau s'y accumule."], ["Black water Level", "relative_percentage", "reservoirs", "Eaux noires (toilettes)", "Le réservoir qui recueille les eaux des toilettes. Il faut le vider au port. Les noms changent selon sa place : avant, arrière, bâbord, tribord."], ["BLE status", "power_dbm", "boitier", "Liaison Bluetooth", "La force du signal entre le boîtier et un petit capteur sans fil (une porte, un compteur…). Plus le chiffre est proche de 0, meilleure est la liaison."], ["Board and Engine Voltage", "voltage_volts", "batteries", "Batterie moteur", "La batterie qui sert à démarrer le moteur, comme celle d'une voiture."], ["Bränslenivå (styrbord)", "relative_percentage", "moteur", "Niveau de carburant", "La jauge du réservoir d'essence ou de gasoil. « Bränslenivå (styrbord) » veut dire niveau de carburant tribord, en suédois (côté droit)."], ["Cabin Lights", "unknown", "confort", "Lumières", "Les éclairages à bord : cabine, salon (saloon), cuisine (galley), et les petites lumières d'ambiance bleues ou blanches (courtesy)."], ["Capacity", "capacity_liters", "reservoirs", "Taille du réservoir", "La contenance totale d'un réservoir, en litres. Sert à transformer un pourcentage en litres."], ["Capteur de porte - Signal strength", "power_dbm", "boitier", "Liaison Bluetooth", "La force du signal entre le boîtier et un petit capteur sans fil (une porte, un compteur…). Plus le chiffre est proche de 0, meilleure est la liaison."], ["COG", "angle_radians", "navigation", "Route suivie", "La direction réelle dans laquelle le bateau avance, en degrés (0° = nord, 90° = est)."], ["COG Reference", "unknown", "navigation", "Route suivie", "La direction réelle dans laquelle le bateau avance, en degrés (0° = nord, 90° = est)."], ["COI/O1 Toilet flush", "unknown", "reservoirs", "Chasse d'eau", "Indique quand on tire la chasse des toilettes."], ["Concentration Dioxyde d'azote (NO2)", "pressure_mbar", "meteo", "Pollution de l'air (gaz)", "Des gaz polluants, surtout dans les ports près des gros navires et des routes."], ["Concentration Dioxyde de souffre (SO2)", "pressure_mbar", "meteo", "Pollution de l'air (gaz)", "Des gaz polluants, surtout dans les ports près des gros navires et des routes."], ["Concentration Monoxyde de carbone (CO)", "pressure_mbar", "meteo", "Monoxyde de carbone (CO)", "Un gaz invisible et sans odeur, rejeté par les moteurs et les chauffages. Il est mortel en cabine fermée."], ["Concentration Ozone (O3)", "pressure_mbar", "meteo", "Pollution de l'air (gaz)", "Des gaz polluants, surtout dans les ports près des gros navires et des routes."], ["Concentration particules < 10µm (PM10)", "pressure_mbar", "meteo", "Particules fines", "Des poussières minuscules dans l'air. Plus elles sont petites (PM1), plus elles entrent loin dans les poumons."], ["Concentration particules < 1µm (PM1)", "pressure_mbar", "meteo", "Particules fines", "Des poussières minuscules dans l'air. Plus elles sont petites (PM1), plus elles entrent loin dans les poumons."], ["Concentration particules < 2,5µm (PM2,5)", "pressure_mbar", "meteo", "Particules fines", "Des poussières minuscules dans l'air. Plus elles sont petites (PM1), plus elles entrent loin dans les poumons."], ["Courtesy Lights Blue", "unknown", "confort", "Lumières", "Les éclairages à bord : cabine, salon (saloon), cuisine (galley), et les petites lumières d'ambiance bleues ou blanches (courtesy)."], ["Courtesy Lights White", "unknown", "confort", "Lumières", "Les éclairages à bord : cabine, salon (saloon), cuisine (galley), et les petites lumières d'ambiance bleues ou blanches (courtesy)."], ["Ctrl1/O1 Roof open", "unknown", "securite", "Toit ouvert", "Indique si le toit ouvrant (hard-top) est ouvert."], ["Current", "current_ampere", "batteries", "Courant électrique", "La quantité d'électricité qui entre ou sort de la batterie, en ampères. Positif = elle se recharge, négatif = elle se vide."], ["Day Cruise", "unknown", "navigation", "Mode jour / mode nuit", "Des réglages tout prêts qui allument les bons équipements (lumières, instruments) pour naviguer de jour ou de nuit."], ["DC Voltage", "voltage_volts", "batteries", "Tension d'une batterie", "La tension (en volts) d'une batterie, sans préciser laquelle. Plus la tension est haute, plus la batterie est chargée."], ["Destination Latitude", "angle_latitude_degrees", "navigation", "Destination", "Les coordonnées GPS du point où le bateau veut aller."], ["Destination Longitude", "angle_longitude_degrees", "navigation", "Destination", "Les coordonnées GPS du point où le bateau veut aller."], ["Direction Order", "unknown", "navigation", "Consigne du pilote automatique", "La direction demandée au pilote automatique, qui tient la barre tout seul."], ["Données environnementales station uRADMonitor Temperature", "temperature_kelvin", "meteo", "Température de l'air", "La température dehors ou dans la cabine."], ["Door", "boolean_open", "securite", "Porte ou trappe ouverte", "Un contact sur une porte, une porte arrière ou un hublot/trappe. Il dit si c'est ouvert ou fermé."], ["Energy", "watt_hours", "batteries", "Énergie consommée ou produite", "La quantité totale d'électricité, en wattheures, comme le compteur électrique d'une maison."], ["Engine Alert Port Engine 3 1", "unknown", "moteur", "Alertes moteur", "Des codes d'alerte envoyés directement par le moteur bâbord (côté gauche)."], ["Engine Alert Port Engine 3 2", "unknown", "moteur", "Alertes moteur", "Des codes d'alerte envoyés directement par le moteur bâbord (côté gauche)."], ["Engine Boost Pressure", "pressure_hpa", "moteur", "Pression du turbo", "Le turbo souffle de l'air dans le moteur pour lui donner plus de puissance. On mesure la force de ce souffle."], ["Engine hours", "time_seconds", "moteur", "Heures moteur", "Le compteur du moteur, comme le kilométrage d'une voiture. C'est lui qui dit quand faire la vidange et l'entretien."], ["Engine Hours", "time_hours", "moteur", "Heures moteur", "Le compteur du moteur, comme le kilométrage d'une voiture. C'est lui qui dit quand faire la vidange et l'entretien."], ["Engine Room Fan", "unknown", "moteur", "Ventilation salle moteur", "Le ventilateur qui évacue la chaleur et les vapeurs d'essence de la salle moteur."], ["Engine Speed", "angular_velocity_rpm", "moteur", "Régime moteur", "La vitesse de rotation du moteur, en tours par minute, comme le compte-tours d'une voiture."], ["Engine Temperature", "temperature_kelvin", "moteur", "Température moteur", "Si le moteur chauffe trop, il peut casser."], ["Engine Tilt/Trim", "relative_percentage", "moteur", "Inclinaison du moteur (trim)", "Sur un moteur hors-bord, l'angle du moteur vers le haut ou vers le bas. Il change la façon dont le bateau avance."], ["Engine Voltage", "voltage_volts", "batteries", "Batterie moteur", "La batterie qui sert à démarrer le moteur, comme celle d'une voiture."], ["Equalization Time Remaining", "time_seconds", "batteries", "Charge d'entretien", "Temps restant d'une charge spéciale qui « rééquilibre » la batterie pour la garder en forme."], ["Freezer", "temperature_celsius", "confort", "Congélateur", "La température du congélateur."], ["Frequency", "frequency_hz", "batteries", "Fréquence du courant", "Le rythme du courant alternatif, normalement 50 Hz en Europe. S'il varie, il y a un souci électrique."], ["Fresh Water Level", "relative_percentage", "reservoirs", "Eau douce", "L'eau propre pour l'évier et la douche. Un bateau peut avoir plusieurs réservoirs : avant, bâbord (gauche), tribord (droite)."], ["Fresh Water Pump", "unknown", "reservoirs", "Pompe à eau douce", "La pompe qui envoie l'eau aux robinets."], ["Fuel Level", "relative_percentage", "moteur", "Niveau de carburant", "La jauge du réservoir d'essence ou de gasoil. « Bränslenivå (styrbord) » veut dire niveau de carburant tribord, en suédois (côté droit)."], ["Fuel Pressure", "unknown", "moteur", "Pression du carburant", "La pression avec laquelle le carburant arrive au moteur. Si elle baisse, un filtre est peut-être bouché."], ["Fuel Rate", "rate_liters_per_hour", "moteur", "Consommation de carburant", "Combien de litres le moteur brûle par heure."], ["FWD Holding Tank", "relative_percentage", "reservoirs", "Eaux noires (toilettes)", "Le réservoir qui recueille les eaux des toilettes. Il faut le vider au port. Les noms changent selon sa place : avant, arrière, bâbord, tribord."], ["Galley Lights", "unknown", "confort", "Lumières", "Les éclairages à bord : cabine, salon (saloon), cuisine (galley), et les petites lumières d'ambiance bleues ou blanches (courtesy)."], ["Generator Battery", "voltage_volts", "batteries", "Batterie du groupe électrogène", "La batterie qui sert à démarrer le groupe électrogène (voir famille Moteur)."], ["Genset Fuel level", "relative_percentage", "moteur", "Groupe électrogène", "Le groupe électrogène est un petit moteur qui fabrique de l'électricité à bord. On suit ses heures, son régime, sa température et son carburant, comme pour le moteur principal."], ["Genset Hours", "time_hours", "moteur", "Groupe électrogène", "Le groupe électrogène est un petit moteur qui fabrique de l'électricité à bord. On suit ses heures, son régime, sa température et son carburant, comme pour le moteur principal."], ["Genset running hours (mac: B43) - BLE status", "power_dbm", "boitier", "Liaison Bluetooth", "La force du signal entre le boîtier et un petit capteur sans fil (une porte, un compteur…). Plus le chiffre est proche de 0, meilleure est la liaison."], ["Genset running hours (mac: BF9) - BLE status", "power_dbm", "boitier", "Liaison Bluetooth", "La force du signal entre le boîtier et un petit capteur sans fil (une porte, un compteur…). Plus le chiffre est proche de 0, meilleure est la liaison."], ["Genset running hours (mac: C0C) - BLE status", "power_dbm", "boitier", "Liaison Bluetooth", "La force du signal entre le boîtier et un petit capteur sans fil (une porte, un compteur…). Plus le chiffre est proche de 0, meilleure est la liaison."], ["Genset Speed", "angular_velocity_rpm", "moteur", "Groupe électrogène", "Le groupe électrogène est un petit moteur qui fabrique de l'électricité à bord. On suit ses heures, son régime, sa température et son carburant, comme pour le moteur principal."], ["Genset Temperature", "temperature_kelvin", "moteur", "Groupe électrogène", "Le groupe électrogène est un petit moteur qui fabrique de l'électricité à bord. On suit ses heures, son régime, sa température et son carburant, comme pour le moteur principal."], ["GPS Satellites", "gps_integer", "boitier", "Satellites GPS", "Le nombre de satellites captés. Plus il y en a, plus la position du bateau est précise."], ["Gray Water Level", "relative_percentage", "reservoirs", "Eaux grises", "Le réservoir des eaux de l'évier et de la douche."], ["GSM Signal strength", "rssi_lookup", "boitier", "Réseau mobile", "La qualité du réseau téléphone (4G) captée par le boîtier. C'est grâce à lui que les données arrivent dans l'app."], ["Hatch status", "boolean_open", "securite", "Porte ou trappe ouverte", "Un contact sur une porte, une porte arrière ou un hublot/trappe. Il dit si c'est ouvert ou fermé."], ["HDG (M)", "angle_radians", "navigation", "Cap", "La direction vers laquelle pointe l'avant du bateau. (M) = par rapport au nord de la boussole, (T) = par rapport au vrai nord."], ["HDG (T)", "angle_radians", "navigation", "Cap", "La direction vers laquelle pointe l'avant du bateau. (M) = par rapport au nord de la boussole, (T) = par rapport au vrai nord."], ["HDOP", "unknown", "boitier", "Précision du GPS", "Une note de précision de la position. Plus le chiffre est petit, plus la position est fiable."], ["Holding #1 (Forward)", "relative_percentage", "reservoirs", "Eaux noires (toilettes)", "Le réservoir qui recueille les eaux des toilettes. Il faut le vider au port. Les noms changent selon sa place : avant, arrière, bâbord, tribord."], ["Holding #3 (Aft)", "relative_percentage", "reservoirs", "Eaux noires (toilettes)", "Le réservoir qui recueille les eaux des toilettes. Il faut le vider au port. Les noms changent selon sa place : avant, arrière, bâbord, tribord."], ["Holding Tank", "relative_percentage", "reservoirs", "Eaux noires (toilettes)", "Le réservoir qui recueille les eaux des toilettes. Il faut le vider au port. Les noms changent selon sa place : avant, arrière, bâbord, tribord."], ["Holding Tank #1", "relative_percentage", "reservoirs", "Eaux noires (toilettes)", "Le réservoir qui recueille les eaux des toilettes. Il faut le vider au port. Les noms changent selon sa place : avant, arrière, bâbord, tribord."], ["Holding Tank #3", "relative_percentage", "reservoirs", "Eaux noires (toilettes)", "Le réservoir qui recueille les eaux des toilettes. Il faut le vider au port. Les noms changent selon sa place : avant, arrière, bâbord, tribord."], ["House Batteries Temp", "temperature_kelvin", "batteries", "Température des batteries", "Une batterie trop chaude s'abîme et peut devenir dangereuse."], ["Hub Battery", "relative_percentage", "boitier", "Batterie du boîtier", "La batterie interne du boîtier, qui le fait tenir même si le courant du bateau est coupé."], ["HUB - BLE status", "power_dbm", "boitier", "Liaison Bluetooth", "La force du signal entre le boîtier et un petit capteur sans fil (une porte, un compteur…). Plus le chiffre est proche de 0, meilleure est la liaison."], ["Humidity", "relative_humidity", "meteo", "Humidité", "L'humidité de l'air dans la cabine. Trop d'humidité fait apparaître de la moisissure."], ["Inverter", "unknown", "batteries", "Convertisseur (onduleur)", "Le convertisseur transforme le 12 V des batteries en 230 V pour les prises à bord. On voit s'il marche et quelle tension il donne."], ["Level", "relative_percentage", "reservoirs", "Réservoir sans nom précis", "La jauge d'un réservoir, sans dire lequel (eau, carburant…). « Tankfüllstand » veut dire niveau du réservoir en allemand. « Port » et « Starboard » veulent dire bâbord et tribord."], ["MF695 S2", "boolean_activated", "verifier", "Référence technique", "Ressemble à une référence de produit avec un numéro d'entrée. On ne sait pas ce qu'il surveille."], ["Motion Sensor", "boolean_activated", "securite", "Détecteur de mouvement", "Détecte une présence dans la cabine, comme une alarme de maison. « Bewegungsmelder » est le même capteur en allemand."], ["MPPT1 current", "current_ampere", "batteries", "Panneaux solaires", "Ce que produisent les panneaux solaires : tension, courant, puissance et énergie du jour. Le « MPPT » est le régulateur qui gère cette charge."], ["Navigation Lights", "unknown", "navigation", "Feux de navigation", "Les feux obligatoires la nuit (rouge, vert, blanc) pour être vu des autres bateaux."], ["Night Cruise", "unknown", "navigation", "Mode jour / mode nuit", "Des réglages tout prêts qui allument les bons équipements (lumières, instruments) pour naviguer de jour ou de nuit."], ["NMEA Instruments", "boolean_power", "boitier", "Instruments de bord", "Indique si les instruments de navigation (sondeur, anémomètre, GPS du bateau) sont allumés et envoient leurs données au boîtier."], ["Number of GPS Satellites", "gps_integer", "boitier", "Satellites GPS", "Le nombre de satellites captés. Plus il y en a, plus la position du bateau est précise."], ["Offset", "length_meters", "navigation", "Profondeur d'eau", "La hauteur d'eau sous le bateau, donnée par le sondeur. « Offset » est le réglage qui corrige la mesure selon la place de la sonde."], ["Oil Pressure", "pressure_hpa", "moteur", "Pression d'huile", "L'huile protège le moteur. Si sa pression chute, le moteur s'abîme très vite."], ["Oil temperature", "temperature_kelvin", "moteur", "Température d'huile", "La chaleur de l'huile moteur."], ["PDOP", "unknown", "boitier", "Précision du GPS", "Une note de précision de la position. Plus le chiffre est petit, plus la position est fiable."], ["Percent Engine Load", "relative_percentage", "moteur", "Effort du moteur", "À quel pourcentage de sa puissance (ou de sa force) le moteur travaille."], ["Percent Engine Torque 1", "relative_percentage", "moteur", "Effort du moteur", "À quel pourcentage de sa puissance (ou de sa force) le moteur travaille."], ["Percent Engine Torque 2", "relative_percentage", "moteur", "Effort du moteur", "À quel pourcentage de sa puissance (ou de sa force) le moteur travaille."], ["Pitch", "angle_radians", "navigation", "Mouvements du bateau", "Comment le bateau bouge sur les vagues : tangage (l'avant monte et descend), roulis (il penche à gauche et à droite), lacet (il tourne), et vitesse de rotation."], ["Port", "relative_percentage", "reservoirs", "Réservoir sans nom précis", "La jauge d'un réservoir, sans dire lequel (eau, carburant…). « Tankfüllstand » veut dire niveau du réservoir en allemand. « Port » et « Starboard » veulent dire bâbord et tribord."], ["PORT Holding Tank", "relative_percentage", "reservoirs", "Eaux noires (toilettes)", "Le réservoir qui recueille les eaux des toilettes. Il faut le vider au port. Les noms changent selon sa place : avant, arrière, bâbord, tribord."], ["Position", "angle_radians", "navigation", "Position", "La position du bateau. Dans la liste, elle est notée comme un angle, ce qui est inhabituel."], ["Pression atmosphérique boitier Oceano Vox", "pressure_mbar", "meteo", "Pression atmosphérique", "La pression de l'air, comme sur un baromètre. Si elle baisse vite, le mauvais temps arrive. Le boîtier Océano Vox apparaît deux fois dans la liste, avec et sans accent."], ["Pression atmosphérique boitier Océano Vox", "pressure_mbar", "meteo", "Pression atmosphérique", "La pression de l'air, comme sur un baromètre. Si elle baisse vite, le mauvais temps arrive. Le boîtier Océano Vox apparaît deux fois dans la liste, avec et sans accent."], ["Rate", "angle_radians", "navigation", "Mouvements du bateau", "Comment le bateau bouge sur les vagues : tangage (l'avant monte et descend), roulis (il penche à gauche et à droite), lacet (il tourne), et vitesse de rotation."], ["Relay", "boolean_activated", "batteries", "Interrupteur commandé à distance", "Un relais est un interrupteur qu'on peut actionner depuis l'app, par exemple pour allumer un chauffage ou une pompe."], ["Relay 1", "boolean_activated", "batteries", "Interrupteur commandé à distance", "Un relais est un interrupteur qu'on peut actionner depuis l'app, par exemple pour allumer un chauffage ou une pompe."], ["Relay 2", "boolean_activated", "batteries", "Interrupteur commandé à distance", "Un relais est un interrupteur qu'on peut actionner depuis l'app, par exemple pour allumer un chauffage ou une pompe."], ["Relay Output", "boolean_activated", "batteries", "Interrupteur commandé à distance", "Un relais est un interrupteur qu'on peut actionner depuis l'app, par exemple pour allumer un chauffage ou une pompe."], ["Roll", "angle_radians", "navigation", "Mouvements du bateau", "Comment le bateau bouge sur les vagues : tangage (l'avant monte et descend), roulis (il penche à gauche et à droite), lacet (il tourne), et vitesse de rotation."], ["Route °", "angle_radians", "navigation", "Route suivie", "La direction réelle dans laquelle le bateau avance, en degrés (0° = nord, 90° = est)."], ["Running hours", "time_seconds", "moteur", "Heures moteur", "Le compteur du moteur, comme le kilométrage d'une voiture. C'est lui qui dit quand faire la vidange et l'entretien."], ["RuzMor", "boolean_activated", "verifier", "Noms de test", "Ces noms ne correspondent à aucun équipement connu. Ce sont probablement des capteurs créés pour des essais."], ["Saloon Lights", "unknown", "confort", "Lumières", "Les éclairages à bord : cabine, salon (saloon), cuisine (galley), et les petites lumières d'ambiance bleues ou blanches (courtesy)."], ["SaLut", "boolean_activated", "verifier", "Noms de test", "Ces noms ne correspondent à aucun équipement connu. Ce sont probablement des capteurs créés pour des essais."], ["Service Battery", "voltage_volts", "batteries", "Batterie de service", "La batterie qui fait marcher la vie à bord : lumières, frigo, pompes, prises."], ["Shore Power", "boolean_connected", "batteries", "Branché au port", "Dit si le bateau est branché à la borne électrique du ponton (le « courant de quai »)."], ["Shore power 1 frequency", "frequency_hz", "batteries", "Fréquence du courant", "Le rythme du courant alternatif, normalement 50 Hz en Europe. S'il varie, il y a un souci électrique."], ["Shore power 1 voltage", "voltage_volts", "batteries", "Tension du courant de quai", "La tension qui arrive de la borne du port, normalement environ 230 V comme une prise de maison."], ["Signal strength", "power_dbm", "boitier", "Liaison Bluetooth", "La force du signal entre le boîtier et un petit capteur sans fil (une porte, un compteur…). Plus le chiffre est proche de 0, meilleure est la liaison."], ["Smoke Detector", "boolean_activated", "securite", "Détecteur de fumée", "Comme le détecteur de fumée d'une maison."], ["SOC 0-10V to 0 -> 100%", "boolean_connected", "batteries", "Charge de la batterie", "La jauge de la batterie, comme sur un téléphone. Quatre noms différents pour la même idée."], ["SOG", "speed_mps", "navigation", "Vitesse sur le fond", "La vraie vitesse du bateau par rapport à la terre, donnée par le GPS. On la compte en nœuds (1 nœud ≈ 1,85 km/h)."], ["Solar Current", "current_ampere", "batteries", "Panneaux solaires", "Ce que produisent les panneaux solaires : tension, courant, puissance et énergie du jour. Le « MPPT » est le régulateur qui gère cette charge."], ["Solar Energy", "watt_hours", "batteries", "Panneaux solaires", "Ce que produisent les panneaux solaires : tension, courant, puissance et énergie du jour. Le « MPPT » est le régulateur qui gère cette charge."], ["Solar Power", "watts", "batteries", "Panneaux solaires", "Ce que produisent les panneaux solaires : tension, courant, puissance et énergie du jour. Le « MPPT » est le régulateur qui gère cette charge."], ["Solar Voltage", "voltage_volts", "batteries", "Panneaux solaires", "Ce que produisent les panneaux solaires : tension, courant, puissance et énergie du jour. Le « MPPT » est le régulateur qui gère cette charge."], ["Source", "unknown", "verifier", "Source", "Sans doute la source d'énergie utilisée (port, batterie, générateur), mais le type de valeur est inconnu."], ["SPARE", "boolean_connected", "verifier", "Entrée libre", "« Spare » veut dire « de réserve » : une entrée du boîtier pas encore attribuée."], ["Speed", "unknown", "navigation", "Vitesse du bateau", "La vitesse, sans préciser comment elle est mesurée."], ["Speed Ground Referenced", "speed_mps", "navigation", "Vitesse sur le fond", "La vraie vitesse du bateau par rapport à la terre, donnée par le GPS. On la compte en nœuds (1 nœud ≈ 1,85 km/h)."], ["Speed Water Referenced", "speed_mps", "navigation", "Vitesse sur l'eau", "La vitesse par rapport à l'eau. Elle diffère de la vitesse sur le fond à cause du courant."], ["Starboard", "relative_percentage", "reservoirs", "Réservoir sans nom précis", "La jauge d'un réservoir, sans dire lequel (eau, carburant…). « Tankfüllstand » veut dire niveau du réservoir en allemand. « Port » et « Starboard » veulent dire bâbord et tribord."], ["State of Charge", "relative_percentage", "batteries", "Charge de la batterie", "La jauge de la batterie, comme sur un téléphone. Quatre noms différents pour la même idée."], ["State-of-Charge", "voltage_percentage", "batteries", "Charge de la batterie", "La jauge de la batterie, comme sur un téléphone. Quatre noms différents pour la même idée."], ["State of Health", "unknown", "batteries", "Santé de la batterie", "L'usure de la batterie. Une batterie neuve est à 100 %, une batterie fatiguée tient moins longtemps."], ["Status", "boolean_activated", "securite", "Porte ou trappe ouverte", "Un contact sur une porte, une porte arrière ou un hublot/trappe. Il dit si c'est ouvert ou fermé."], ["STBD Holding Tank", "relative_percentage", "reservoirs", "Eaux noires (toilettes)", "Le réservoir qui recueille les eaux des toilettes. Il faut le vider au port. Les noms changent selon sa place : avant, arrière, bâbord, tribord."], ["Systems Off", "unknown", "batteries", "Tout allumer / tout éteindre", "Une commande ou un état global qui allume ou coupe tous les systèmes du bateau d'un coup."], ["Systems On", "unknown", "batteries", "Tout allumer / tout éteindre", "Une commande ou un état global qui allume ou coupe tous les systèmes du bateau d'un coup."], ["TALALUTTE", "boolean_activated", "verifier", "Noms de test", "Ces noms ne correspondent à aucun équipement connu. Ce sont probablement des capteurs créés pour des essais."], ["Tank 1", "relative_percentage", "reservoirs", "Réservoir sans nom précis", "La jauge d'un réservoir, sans dire lequel (eau, carburant…). « Tankfüllstand » veut dire niveau du réservoir en allemand. « Port » et « Starboard » veulent dire bâbord et tribord."], ["Tank 2", "relative_percentage", "reservoirs", "Réservoir sans nom précis", "La jauge d'un réservoir, sans dire lequel (eau, carburant…). « Tankfüllstand » veut dire niveau du réservoir en allemand. « Port » et « Starboard » veulent dire bâbord et tribord."], ["Tankfüllstand", "relative_percentage", "reservoirs", "Réservoir sans nom précis", "La jauge d'un réservoir, sans dire lequel (eau, carburant…). « Tankfüllstand » veut dire niveau du réservoir en allemand. « Port » et « Starboard » veulent dire bâbord et tribord."], ["Temperature", "temperature_celsius", "meteo", "Température de l'air", "La température dehors ou dans la cabine."], ["Time Remaining", "time_seconds", "batteries", "Autonomie restante", "Combien de temps la batterie peut encore tenir avec la consommation actuelle."], ["TWA", "angle_radians", "meteo", "Vent réel", "Le vrai vent, sans l'effet de la vitesse du bateau : angle (TWA) et vitesse (TWS)."], ["TWS", "speed_mps", "meteo", "Vent réel", "Le vrai vent, sans l'effet de la vitesse du bateau : angle (TWA) et vitesse (TWS)."], ["Unkown Level D", "relative_percentage", "verifier", "Niveau inconnu", "Un niveau de réservoir dont on ne connaît pas la nature (et dont le nom contient une faute)."], ["Variation", "angle_radians", "navigation", "Écart de la boussole", "La différence entre le nord de la boussole et le vrai nord. Elle change selon l'endroit sur la Terre."], ["Vitesse du bateau", "unknown", "navigation", "Vitesse du bateau", "La vitesse, sans préciser comment elle est mesurée."], ["Voltage", "voltage_volts", "batteries", "Tension d'une batterie", "La tension (en volts) d'une batterie, sans préciser laquelle. Plus la tension est haute, plus la batterie est chargée."], ["Water #1 (Forward)", "relative_percentage", "reservoirs", "Eau douce", "L'eau propre pour l'évier et la douche. Un bateau peut avoir plusieurs réservoirs : avant, bâbord (gauche), tribord (droite)."], ["Water #2 (Port)", "relative_percentage", "reservoirs", "Eau douce", "L'eau propre pour l'évier et la douche. Un bateau peut avoir plusieurs réservoirs : avant, bâbord (gauche), tribord (droite)."], ["Water #3 (Starboard)", "relative_percentage", "reservoirs", "Eau douce", "L'eau propre pour l'évier et la douche. Un bateau peut avoir plusieurs réservoirs : avant, bâbord (gauche), tribord (droite)."], ["Water Depth", "length_meters", "navigation", "Profondeur d'eau", "La hauteur d'eau sous le bateau, donnée par le sondeur. « Offset » est le réglage qui corrige la mesure selon la place de la sonde."], ["Water Temperature", "temperature_kelvin", "meteo", "Température de l'eau", "La température de la mer."], ["Water usage", "capacity_liters", "reservoirs", "Eau consommée", "Combien de litres d'eau ont été utilisés."], ["Weather station Pressure", "pressure_mbar", "meteo", "Pression atmosphérique", "La pression de l'air, comme sur un baromètre. Si elle baisse vite, le mauvais temps arrive. Le boîtier Océano Vox apparaît deux fois dans la liste, avec et sans accent."], ["Yaw", "angle_radians", "navigation", "Mouvements du bateau", "Comment le bateau bouge sur les vagues : tangage (l'avant monte et descend), roulis (il penche à gauche et à droite), lacet (il tourne), et vitesse de rotation."]];
const MT={relative_percentage:'Pourcentage (%)',relative_humidity:'Humidité (%)',voltage_percentage:'Charge (%)',voltage_volts:'Tension (V)',current_ampere:'Courant (A)',watts:'Puissance (W)',watt_hours:'Énergie (Wh)',frequency_hz:'Fréquence (Hz)',temperature_celsius:'Température (°C)',temperature_kelvin:'Température (K, −273 pour des °C)',pressure_hpa:'Pression (hPa)',pressure_mbar:'Pression (mbar)',speed_mps:'Vitesse (m/s, ×2 ≈ nœuds)',angle_radians:'Angle (radians, ×57 ≈ degrés)',angle_latitude_degrees:'Latitude (°)',angle_longitude_degrees:'Longitude (°)',angular_velocity_rpm:'Régime (tr/min)',length_meters:'Distance (m)',time_hours:'Durée (h)',time_seconds:'Durée (s)',capacity_liters:'Volume (L)',rate_liters_per_hour:'Débit (L/h)',power_dbm:'Signal (dBm)',rssi_lookup:'Réseau mobile (barres)',gps_integer:'Nombre (satellites)',unknown:'Non précisé'};
const mt=t=>t.startsWith('boolean')?'Oui / Non':(MT[t]||t);

/* ======================= Graphiques (SVG, une seule échelle par graphique) ======================= */
const CH={};let chN=0;
function lineChart(o){
  const id='ch'+(chN++),W=640,H=o.h||230,L=50,R=16,T=18,B=30;
  const x=i=>L+(W-L-R)*i/NOWH, y=v=>T+(H-T-B)*(1-(v-o.min)/(o.max-o.min));
  const d=o.data.map((v,i)=>`${i?'L':'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
  const n=o.data.length;
  const area=`${d}L${x(n-1).toFixed(1)},${H-B}L${x(0)},${H-B}Z`;
  CH[id]={o,x,y,W,L,R,n};
  const e=last(o.data);
  return `<div class="chart"><svg data-ch="${id}" viewBox="0 0 ${W} ${H}" tabindex="0" role="img" aria-label="${esc(o.label)}">
    ${o.ticks.map(t=>`<line class="gl" x1="${L}" x2="${W-R}" y1="${y(t)}" y2="${y(t)}"/><text class="ax" x="${L-8}" y="${y(t)+4}" text-anchor="end">${o.tf(t)}</text>`).join('')}
    ${DAYS.map((dd,i)=>`${i?`<line class="gd" x1="${x(i*24)}" x2="${x(i*24)}" y1="${T}" y2="${H-B}"/>`:''}<text class="ax" x="${Math.min(x(i*24+12),W-R-18)}" y="${H-9}" text-anchor="middle">${dd}</text>`).join('')}
    ${o.ev?`<line class="ev" x1="${x(o.ev.i)}" x2="${x(o.ev.i)}" y1="${T}" y2="${H-B}"/><text class="lbl" x="${x(o.ev.i)-6}" y="${T+12}" text-anchor="end">${esc(o.ev.l)}</text>`:''}
    ${o.thr!=null?`<line class="thr" x1="${L}" x2="${W-R}" y1="${y(o.thr)}" y2="${y(o.thr)}"/><text class="lbl" x="${L+8}" y="${y(o.thr)-6}">${esc(o.thrL)}</text>`:''}
    <path class="ar" d="${area}"/><path class="ln" d="${d}"/>
    <circle class="dt" cx="${x(n-1)}" cy="${y(e)}" r="4.5"/>
    <g class="hov" visibility="hidden"><line class="cross" y1="${T}" y2="${H-B}"/><circle class="dt" r="5"/></g>
    <rect x="${L}" y="${T}" width="${W-L-R}" height="${H-T-B}" fill="transparent"/>
  </svg></div>`;
}
function barChart(o){
  const W=640,H=o.h||220,L=44,R=12,T=22,B=30,n=o.items.length,band=(W-L-R)/n,bw=Math.min(band*.6,44);
  const y=v=>T+(H-T-B)*(1-v/o.max), y0=H-B;
  const bars=o.items.map((it,i)=>{
    const cx=L+band*i+band/2,x0=cx-bw/2,top=y(it.v),r=Math.min(4,(y0-top)/2);
    const p=it.v>0?`M${x0},${y0}V${top+r}Q${x0},${top} ${x0+r},${top}H${x0+bw-r}Q${x0+bw},${top} ${x0+bw},${top+r}V${y0}Z`:'';
    return `<g class="bar ${it.c||''}" tabindex="0" data-tip="${esc(o.fmt(it.v))}|${esc(it.tip||it.l)}">
      <rect x="${L+band*i}" y="${T}" width="${band}" height="${y0-T}" fill="transparent"/>${p?`<path d="${p}"/>`:''}
      ${it.show?`<text class="bv" x="${cx}" y="${top-6}" text-anchor="middle">${esc(o.fmt(it.v))}</text>`:''}
      <text class="ax" x="${cx}" y="${H-9}" text-anchor="middle">${esc(it.l)}</text></g>`}).join('');
  return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label)}">
    ${o.ticks.map(t=>`<line class="gl" x1="${L}" x2="${W-R}" y1="${y(t)}" y2="${y(t)}"/><text class="ax" x="${L-8}" y="${y(t)+4}" text-anchor="end">${o.tf?o.tf(t):t}</text>`).join('')}
    ${bars}
    ${o.ref?`<line class="ref" x1="${L}" x2="${W-R}" y1="${y(o.ref.v)}" y2="${y(o.ref.v)}"/><text class="lbl" x="${W-R}" y="${y(o.ref.v)-6}" text-anchor="end">${esc(o.ref.l)}</text>`:''}
  </svg></div>`;
}
function hbars(items,max,fmt){
  return items.map(it=>`<div class="hrow" data-tip="${esc(fmt(it.v))}|${esc(it.tip||it.l)}"><span>${esc(it.l)}</span><span class="tr"><i style="width:${it.v/max*100}%"></i></span><span class="v">${esc(fmt(it.v))}</span></div>`).join('');
}
function spark(a,min,max){
  const W=240,H=34,x=i=>i/NOWH*W,y=v=>2+(H-6)*(1-(v-min)/(max-min));
  const d=a.map((v,i)=>`${i?'L':'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
  return `<svg class="spark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true"><path class="ar" d="${d}L${x(a.length-1)},${H}L0,${H}Z"/><path class="ln" d="${d}" vector-effect="non-scaling-stroke"/></svg>`;
}
const SPK={batt:[11,13.2],hum:[40,90],pres:[995,1025]};
function bindCharts(){
  document.querySelectorAll('svg[data-ch]').forEach(svg=>{
    const c=CH[svg.dataset.ch];if(!c)return;
    const g=svg.querySelector('.hov'),ln=g.querySelector('line'),dt=g.querySelector('circle');
    let cur=c.n-1;
    const show=(i,cx,cy)=>{
      i=Math.max(0,Math.min(c.n-1,i));cur=i;
      const X=c.x(i),Y=c.y(c.o.data[i]);
      ln.setAttribute('x1',X);ln.setAttribute('x2',X);dt.setAttribute('cx',X);dt.setAttribute('cy',Y);g.setAttribute('visibility','visible');
      if(cx==null){const r=svg.getBoundingClientRect();cx=r.left+X/c.W*r.width;cy=r.top+Y/c.W*r.width;}
      tip(c.o.tf(c.o.data[i],true),hourLabel(i),cx,cy);
    };
    svg.addEventListener('pointermove',e=>{const r=svg.getBoundingClientRect();const vx=(e.clientX-r.left)/r.width*c.W;show(Math.round((vx-c.L)/(c.W-c.L-c.R)*NOWH),e.clientX,e.clientY)});
    svg.addEventListener('pointerleave',()=>{g.setAttribute('visibility','hidden');hideTip()});
    svg.addEventListener('focus',()=>show(cur));
    svg.addEventListener('blur',()=>{g.setAttribute('visibility','hidden');hideTip()});
    svg.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(cur-1)}if(e.key==='ArrowRight'){e.preventDefault();show(cur+1)}});
  });
}
const TIP=()=>document.getElementById('tip');
function tip(v,l,x,y){const t=TIP();t.replaceChildren();const b=document.createElement('b');b.textContent=v;const s=document.createElement('span');s.textContent=l;t.append(b,s);t.hidden=false;
  const w=t.offsetWidth,h=t.offsetHeight;let left=x+14,top=y-h-12;if(left+w>innerWidth-8)left=x-w-14;if(top<8)top=y+16;t.style.left=Math.max(8,left)+'px';t.style.top=top+'px';}
function hideTip(){TIP().hidden=true}
document.addEventListener('pointerover',e=>{const el=e.target.closest('[data-tip]');if(!el)return;const [v,l]=el.dataset.tip.split('|');tip(v,l,e.clientX,e.clientY)});
document.addEventListener('pointermove',e=>{const el=e.target.closest('[data-tip]');if(!el)return;const [v,l]=el.dataset.tip.split('|');tip(v,l,e.clientX,e.clientY)});
document.addEventListener('pointerout',e=>{const el=e.target.closest('[data-tip]');if(el&&!el.contains(e.relatedTarget))hideTip()});
document.addEventListener('focusin',e=>{const el=e.target.closest('[data-tip]');if(!el)return;const r=el.getBoundingClientRect();const [v,l]=el.dataset.tip.split('|');tip(v,l,r.left+r.width/2,r.top)});
document.addEventListener('focusout',e=>{if(e.target.closest('[data-tip]'))hideTip()});

const battChart=(id,h)=>{const s=serOf(id).batt;return lineChart({data:s,min:11,max:13.5,ticks:[11,11.5,12,12.5,13,13.5],tf:(v,p)=>nf(v,p?2:1)+' V',thr:11.8,thrL:'Seuil d’alerte 11,8 V',ev:id==='b2'?{i:CUT,l:'Prise de quai débranchée'}:null,label:'Tension de la batterie de service sur 7 jours',h})};
const humChart=id=>lineChart({data:serOf(id).hum,min:40,max:90,ticks:[40,50,60,70,80,90],tf:(v,p)=>nf(v,p?1:0)+' %',thr:75,thrL:'Au-dessus de 75 % : moisissure',label:'Humidité de la cabine sur 7 jours'});
const presChart=id=>lineChart({data:serOf(id).pres,min:995,max:1025,ticks:[995,1005,1015,1025],tf:(v,p)=>nf(v,p?1:0)+' hPa',label:'Pression atmosphérique sur 7 jours'});

/* ======================= Calculs (prototype) ======================= */
function health(){
  const late=S.tasks.find(t=>t.id==='t1'&&!t.done);
  const stock=S.tasks.find(t=>t.id==='t2'&&!t.done);
  const box=!S.boats.find(b=>b.id==='b1').steps[3];
  const acts=[];
  const crit=alerts().filter(a=>a.sev==='crit');
  crit.forEach(a=>acts.push({t:`Alerte capteur : ${a.d.n.toLowerCase()}`,d:`${a.b.name} · ${a.val}`,go:'#capteurs',cap:a.b.id}));
  if(late) acts.push({t:'1 inspection en retard',d:'Contrôle à 1 an · Test Boat',go:'#bateaux',boat:'b3'});
  if(stock) acts.push({t:'8 bateaux à régulariser',d:'Déclaration de stock de novembre',go:'#stock'});
  if(box) acts.push({t:'1 boîtier à activer',d:'Princess 3 · mise en service',go:'#bateaux',boat:'b1'});
  const m={insp:late?92:97,stock:stock?96:100,box:box?80:90};
  return {ok:acts.length===0,acts,m};
}
function statusCrit(){
  const h=health().m;
  return [
    {k:'Inspections faites à temps',v:h.insp,seuil:95,why:'Inspections réalisées avant leur date limite, sur le trimestre.'},
    {k:'Stock déclaré chaque mois',v:h.stock,seuil:90,why:'Part des bateaux en stock déclarés à temps.'},
    {k:'Boîtiers activés à la livraison',v:h.box,seuil:85,why:'Bateaux livrés avec le boîtier activé et le client rattaché.'}
  ];
}
const connected=()=>Object.keys(V).filter(online).length+(S.boats.find(b=>b.id==='b1').steps[3]?1:0);
const offline=()=>Object.keys(V).filter(id=>!online(id));

/* ======================= Navigation ======================= */
const NAV=[
  {sec:'Activité'},
  {h:'dashboard',l:'Tableau de bord',i:'grid'},
  {h:'capteurs',l:'Capteurs',i:'pulse',cnt:()=>alerts().length,nw:true},
  {h:'bateaux',l:'Bateaux',i:'boat'},
  {h:'clients',l:'Clients',i:'users'},
  {h:'messages',l:'Messages',i:'msg',cnt:()=>S.convs.filter(c=>c.unread).length},
  {h:'fleet',l:'Fleet',i:'key',cnt:()=>1},
  {h:'notifications',l:'Notifications',i:'bell',cnt:()=>2},
  {sec:'Stock'},
  {h:'stock',l:'Déclaration…',i:'clip',cnt:()=>typeof regLeft==='function'?regLeft().length:0},
  {h:'historique',l:'Historique',i:'hist'},
  {h:'partage',l:'Stock partagé',i:'share'},
  {sec:'Compte'},
  {h:'concession',l:'Ma concession',i:'award'},
  {h:'services',l:'Services',i:'euro'},
  {h:'parametres',l:'Paramètres',i:'gear'}
];
function route(){return (location.hash||'#dashboard').slice(1)||'dashboard'}
function renderNav(){
  const r=route();
  document.getElementById('nav').innerHTML=NAV.map(n=>{
    if(n.sec) return `<div class="nav-sec">${n.sec}</div>`;
    const c=n.cnt?n.cnt():0;
    const on=r===n.h||(r==='bilan'&&n.h==='dashboard');
    return `<a href="#${n.h}" class="${on?'on':''}">${ic(n.i,22,1.6)}${n.l}${c?`<span class="cnt">${c}</span>`:''}${n.nw&&!c?`<span class="nw">${NEW}</span>`:''}</a>`;
  }).join('')+`<div class="nav-sec">Aide</div><a href="#" data-guide class="${r==='guides'?'on':''}">${ic('book',22,1.6)}Guide et nouveautés${typeof tKey==='function'&&tKey('sp-news-seen')!==TOURS.nouveautes.ver?`<span class="nw">${NEW}</span>`:''}</a>`;
  const ro=roleOf(S.role);
  const P=PEOPLE[S.user];
  document.getElementById('me').innerHTML=`${ic('user',20)}<span style="min-width:0">${P.n}<span class="muted" style="display:block;font-size:12.5px;font-weight:400">${P.t}${S.user==='directeur'&&S.role!=='directeur'?` · voit la vue ${ro.l.toLowerCase()}`:''}</span></span>`;
}
const PEOPLE={directeur:{n:'Laurine G.',t:'Directrice de concession'},commercial:{n:'Hugo M.',t:'Commercial'},technicien:{n:'Sami B.',t:'Technicien'},atelier:{n:'Marc D.',t:'Chef d’atelier'}};
const roleTabs=()=>''; /* bloc « Voir comme » retiré : chaque profil voit sa propre vue */
function setUser(u){S.user=u;S.role=u;try{localStorage.setItem('sp-user',u);localStorage.setItem('sp-role',u)}catch(_){}if(typeof renderTop==='function')renderTop();render();}
const kpi=(l,v,s,st='')=>`<section class="card kpi ${st?'is-'+st:''}"><small>${l}</small><b>${v}</b><span class="s">${s}</span></section>`;
const stChip=s=>s==='crit'?`<span class="sc-badge b-crit">${ic('alert',14)} Alerte</span>`:s==='warn'?`<span class="sc-badge b-warn">${ic('alert',14)} À surveiller</span>`:s==='off'?`<span class="sc-badge b-none">${ic('sigoff',14)} Pas de données</span>`:`<span class="sc-badge b-ok">${ic('check',14)} OK</span>`;

/* ======================= Tableau de bord ======================= */

function myDay(){
  const open=S.tasks.filter(t=>!t.done), done=S.tasks.filter(t=>t.done);
  const pct=Math.round(done.length/S.tasks.length*100);
  const body=open.length?`<div>${open.map(t=>`
        <div class="task"><button class="tick" data-tick="${t.id}" aria-label="Marquer « ${t.title} » comme fait"></button>
          <div class="tt"><b>${t.title}</b><span class="${t.nudge?'nudge':''}">${t.late?'<span class="chip c-orange" style="margin-right:6px">En retard</span>':''}${t.ctx}</span></div>
          <a class="btn btn-out btn-xs" href="${t.go}" data-go-boat="${t.boat||''}">${t.kind==='msg'?'Répondre':'Voir le détail'}</a></div>`).join('')}</div>
      ${done.length?`<div class="done-list">Traité aujourd’hui : ${done.map(t=>t.title).join(' · ')}</div>`:''}`
    :`<div class="alldone"><div class="big">${ic('check',30,2.4)}</div><h4>Tout est traité</h4><div class="muted">Plus rien n’attend aujourd’hui.</div><button class="btn btn-ghost btn-xs" id="resetDay">Revoir la journée (démo)</button></div>`;
  return `<section class="card" aria-label="Ma journée"><div class="card-h" style="flex-direction:column;gap:10px">
      <div class="day-h" style="width:100%"><h3>Ma journée</h3><span class="muted" style="margin-left:auto">Mardi 10 novembre</span></div>
      <div style="width:100%;display:flex;align-items:center;gap:12px"><div class="prog" style="flex:1"><i style="width:${pct}%"></i></div><span class="muted" style="font-size:13px;font-variant-numeric:tabular-nums">${done.length} sur ${S.tasks.length} traitées</span></div>
    </div><div class="card-b" style="padding-top:6px">${body}${retSection()}</div></section>`;
}
function parc(){
  const h=health();
  return `<section class="card" aria-label="État du parc"><div class="card-h"><h3>État du parc</h3><span class="muted" style="margin-left:auto;font-size:13px">90 derniers jours</span></div>
    <div class="card-b" style="display:flex;flex-direction:column;gap:12px">
      <div class="health ${h.ok?'ok':'warn'}"><div class="ico">${ic(h.ok?'check':'pulse',20,2.2)}</div><div><b>${h.ok?'Parc en bonne santé':'À surveiller'}</b><span style="font-size:13px">${h.ok?'Aucune alerte en retard, stock à jour.':`${h.acts.length} point${h.acts.length>1?'s':''} pour revenir au vert`}</span></div></div>
      ${h.ok?'':`<div>${h.acts.map(a=>`<div class="act"><span class="b"></span><div style="flex:1;min-width:0"><b style="font-weight:500">${a.t}</b><div class="muted" style="font-size:12.5px">${a.d}</div></div><a class="btn btn-ghost btn-xs" href="${a.go}" data-go-boat="${a.boat||''}" data-capboat="${a.cap||''}">Régler</a></div>`).join('')}</div>`}
      <div>${[['Inspections à temps',h.m.insp,95],['Stock déclaré',h.m.stock,90],['Boîtiers activés à la livraison',h.m.box,85]].map(([k,v,s])=>`
        <div class="metric"><span>${k}</span><span class="v">${v} %</span><div class="mbar"><i style="width:${v}%;background:${v>=s?'var(--green)':'var(--orange)'}"></i><u style="left:${s}%" title="Objectif ${s} %"></u></div></div>`).join('')}
        <div class="muted" style="font-size:12px;margin-top:4px">Le trait marque l’objectif du réseau.</div></div>
    </div></section>`;
}
const WEEKS=['S35','S36','S37','S38','S39','S40','S41','S42','S43','S44','S45','S46'];
const ALW=[3,2,4,1,2,5,3,6,4,3,5,7];
function alertsCard(){
  const all=alerts(),lim=S.alAll?all.length:6,al=all.slice(0,lim);
  return `<section class="card"><div class="card-h"><div><h3>Alertes capteurs en cours</h3><div class="sub">Sur ${withData().length} bateaux qui envoient des données · les plus graves en premier</div></div><div class="total"><small>Ouvertes</small><b>${all.length}</b></div></div>
    <div class="card-b" style="padding-top:4px">${al.map(a=>`<div class="alrow">
      <div style="min-width:0"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b style="font-weight:600">${esc(a.b.name)}</b>${stChip(a.sev)}<span class="muted" style="font-size:12.5px">${esc(a.b.owner)}</span></div>
        <div style="margin-top:3px"><b style="font-weight:500">${a.d.n} : ${a.val}</b> · <span class="muted">${a.txt}${a.since?` · ${a.since}`:''}</span></div></div>
      <div class="acts">${a.sev==='crit'?`<a class="btn btn-ghost btn-xs" href="#messages">Prévenir le client</a>`:''}<a class="btn btn-out btn-xs" href="#capteurs" data-capboat="${a.b.id}">Voir les capteurs</a></div></div>`).join('')}
    ${all.length>6?`<button class="btn btn-ghost more" data-alall>${S.alAll?'Afficher moins':`Afficher les ${all.length-6} autres alertes`}</button>`:''}</div></section>`;
}
const OPP=[
  {b:'b3',sig:'Santé batterie 62 %',sv:'warn',p:'Batterie de service neuve, pose comprise',pr:'≈ 420 €'},
  {b:'b6',sig:'Humidité cabine 81 %',sv:'warn',p:'Déshumidificateur + hivernage surveillé',pr:'Sur devis'},
  {b:'b7',sig:'Révision 250 h dans 3 h',sv:'warn',p:'Contrat d’entretien annuel',pr:'Sur devis'},
  {b:'b4',k:'cale',sig:'Pas de capteur d’eau dans la cale',sv:'off',p:'Capteur de présence d’eau',pr:'178,80 €'},
  {b:'b2',sig:'Batterie vidée après une coupure du quai',sv:'crit',p:'Panneau solaire d’appoint',pr:'Sur devis'}
];
const SHOP0=[
  ['Capteur d’ouverture de porte magnétique','94,80 €','porte','Sécurité'],['Capteur d’ouverture de trappe mécanique','202,80 €','trappe','Sécurité'],['Détecteur de mouvement','178,80 €','mvt','Sécurité'],['Capteur de présence d’eau','178,80 €','cale','Sécurité'],
  ['Capteur antivol pour moteur hors-bord','94,80 €','antiM','Sécurité'],['Capteur antivol pour annexe','94,80 €','antiA','Sécurité'],['Capteur de tension de batterie','310,80 €','battS','Maintenance'],['Capteur de prise de quai','178,80 €','quai','Maintenance']
];
const shop=()=>SHOP0.map(s=>[s[0],s[1],eqCount(s[2]),s[3],s[2]]);


const PLAN=[
  {d:'Mer. 11',b:'b7',t:'Révision 250 h : vidange, filtres, courroie',o:'Capteur · heures moteur',st:'warn'},
  {d:'Jeu. 12',b:'b3',t:'Contrôle à 1 an + test de la batterie de service (santé 62 %)',o:'Inspection en retard',st:'crit'},
  {d:'Ven. 13',b:'b4',t:'Révision de rodage 100 h',o:'Capteur · heures moteur',st:'warn'},
  {d:'Lun. 16',b:'b6',t:'Hivernage : déshumidificateur, vidange eau douce',o:'Capteur · humidité',st:'warn'},
  {d:'Mar. 17',b:'b2',t:'Contrôle batterie après décharge profonde',o:'Capteur · batterie',st:'warn'}
];

/* ======================= Capteurs ======================= */

function devCard(d,v){
  const sv=d.s[0],why=d.why[S.role];
  const g=d.gauge?d.gauge(v):null;
  return `<article class="dev ${sv==='ok'?'':'is-'+sv}">
    <div class="dev-top"><b>${d.n}</b>${stChip(sv)}</div>
    <div class="dv-row">${typeof sDot==='function'?sDot(d.k,v,sv,52):''}<div><div class="dv">${d.main(v)}</div><div class="st">${d.s[1]}${(v.since||{})[d.k]?` · ${v.since[d.k]}`:''}</div></div></div>
    ${d.ser?spark(serOf(S.cb)[d.ser],...SPK[d.ser]):''}
    <p class="what">${d.what}</p>
    ${d.subs(v).length?`<div class="subs">${d.subs(v).map(s=>`<div><span class="muted">${s[0]}</span><span>${s[1]}</span></div>`).join('')}</div>`:''}
    ${why?`<div class="why"><b>Pour le ${roleOf(S.role).l.toLowerCase()} :</b> ${why}</div>`:''}
    <div class="codes">${d.raw.map(r=>`<span class="code">${esc(r)}</span>`).join('')}</div>
  </article>`;
}
function listRows(){
  const q=S.q.trim().toLowerCase(),F=S.info&&S.infoFam;
  const hit=s=>!q||(s[0]+' '+s[3]+' '+s[4]+' '+mt(s[1])).toLowerCase().includes(q);
  const tr=s=>`<tr><td><span class="code">${esc(s[0])}</span></td><td><b style="font-weight:500">${esc(s[3])}</b><div class="muted" style="font-size:12.5px">${esc(s[4])}</div></td><td>${esc(F?CFAM.find(x=>x.id===famOf5(s[2])).l:FAM[s[2]].t)}</td><td>${esc(mt(s[1]))}</td><td>${FAM[s[2]].roles.map(r=>`<span class="rtag ${r===S.role?'me':''}">${roleOf(r).l}</span>`).join(' ')}</td></tr>`;
  if(F){ /* guide d'une famille : ses capteurs ; la recherche porte sur les 169 */
    const mine=SENSORS.filter(s=>famOf5(s[2])===F&&hit(s)),other=q?SENSORS.filter(s=>famOf5(s[2])!==F&&hit(s)):[];
    const grp=t=>`<tr class="grp"><td colspan="5">${t}</td></tr>`;
    const html=(q&&mine.length?grp(`Dans ${CFAM.find(x=>x.id===F).l} · ${mine.length}`):'')+mine.map(tr).join('')+(other.length?grp(`Dans les autres familles · ${other.length}`)+other.map(tr).join(''):'');
    return {n:mine.length+other.length,html:html||`<tr><td colspan="5" class="muted">Aucun capteur ne correspond. Essayez « batterie », « porte » ou « Bilge ».</td></tr>`};
  }
  const rows=SENSORS.filter(s=>(!S.fam||s[2]===S.fam)&&hit(s));
  return {n:rows.length,html:rows.map(tr).join('')||`<tr><td colspan="5" class="muted">Aucun capteur ne correspond. Essayez « batterie », « porte » ou « Bilge ».</td></tr>`};
}
function listSection(){
  const r=listRows();
  return `<div style="display:flex;flex-direction:column;gap:12px">
      <div class="filters"><label class="in">${ic('search',18)}<input id="sq" type="search" placeholder="${S.info&&S.infoFam?'Chercher dans les '+SENSORS.length+' capteurs…':'Ex. batterie, porte, Bilge, AWS…'}" value="${esc(S.q)}" aria-label="Chercher un capteur" autocomplete="off"></label>
        ${S.info&&S.infoFam?'':`<select id="sf" aria-label="Famille"><option value="">Toutes les familles</option>${Object.entries(FAM).map(([k,f])=>`<option value="${k}" ${S.fam===k?'selected':''}>${f.t} (${SENSORS.filter(s=>s[2]===k).length})</option>`).join('')}</select>`}
        <span class="muted"><b id="lcount" style="color:var(--ink)">${r.n}</b> affichés</span></div>
      <div class="tw"><table class="st"><thead><tr><th>Nom dans le fichier</th><th>En clair</th><th>Famille</th><th>Type de valeur</th><th>Utile pour</th></tr></thead><tbody id="lbody">${r.html}</tbody></table></div>
    </div>`;
}
/* ======================= Bateaux (prototype + bloc capteurs) ======================= */
const STEPS=[
  {t:'Réception du bateau',d:'Bateau reçu et contrôlé à l’arrivée.'},
  {t:'Déclaration en stock',d:'Déclaré dans le stock de la concession.'},
  {t:'Rattacher le propriétaire',d:'Fiche client créée et liée au bateau.'},
  {t:'Activer le boîtier',d:'Unité principale 3426100474 : lancer le diagnostic pour vérifier qu’elle remonte bien.',btn:'Lancer le diagnostic'},
  {t:'Préparer la mise en service',d:'Formulaire de livraison avec le client.',btn:'Préparer la mise en service',warn:true}
];


/* = fin */

/* ======================= Parc élargi : 41 bateaux d'exemple en plus, pour tester une grande flotte ======================= */
(function(){
  const NAMES=['Alizé','Bora','Dune','Écume','Fleur de Sel','Goéland','Héol','Iroise','Jade','Kalinda','Lagon','Marée Haute','Nausicaa','Orque','Perle','Quiétude','Ressac','Sillage','Tramontane','Ulysse','Vent d’Ouest','Wahoo','Xora','Yole','Zéphyr','Albatros','Brise','Cormoran','Dauphin','Embrun','Farniente','Gwenn','Hirondelle','Île Verte','Joséphine','Korrigan','Libeccio','Mouette','Noroît','Océane','Sirène'];
  const MODELS=['Oceanis 30.1','Antares 9','Flyer 8','Swift Trawler 41','First 27','Gran Turismo 36','Sun Odyssey 410','Merry Fisher 795','Cap Camarat 7.5','Prestige 520','Leader 33','NC 1095'];
  const LN=['Martin','Bernard','Dubois','Thomas','Robert','Richard','Petit','Durand','Moreau','Simon','Laurent','Lefebvre','Michel','Garcia','David','Bertrand','Roux','Vincent','Fournier','Girard'];
  const FN=['A.','C.','É.','F.','J.','L.','M.','N.','P.','S.'];
  NAMES.forEach((n,i)=>{
    const id='g'+String(i+1).padStart(2,'0');
    const st=i>=38?'En stock':i>=36?'Mise en service':'Vendu';
    S.boats.push({id,name:n,model:MODELS[i%MODELS.length],owner:st==='En stock'?'—':`${FN[i%FN.length]} ${LN[(i*7)%LN.length]}`,status:st,brand:n[0].toUpperCase(),hin:`FR-BEN${(31000+i*137)}`,steps:st==='Mise en service'?[true,true,i%2===0,false,false]:null});
    if(st!=='Vendu'){NOBOX[id]=st==='En stock'?'En stock : pas encore de boîtier.':'Boîtier pas encore installé.';return;}
    const r=rng(1000+i*31),R=(a,b)=>a+(b-a)*r();
    const next=[100,250,500,750,1000][i%5],eh=Math.round(next-R(30,90));
    const v={battS:0,soc:Math.round(R(70,97)),soh:Math.round(R(76,98)),battM:+R(12.5,12.9).toFixed(2),quai:true,eh:i===11?495:Math.max(12,eh),next:i===11?500:next,et:Math.round(R(76,85)),op:+R(3.2,3.9).toFixed(1),
      carb:Math.round(R(20,95)),cap:[180,250,300,400,500][i%5],eau:Math.round(R(15,90)),noires:i===26?86:Math.round(R(0,60)),hum:0,tc:Math.round(R(8,16)),pres:0,gsm:i===18?1:2+Math.round(R(0,3)),hubB:Math.round(R(60,100)),sat:Math.round(R(5,11)),
      lastSeen:i===18?'il y a 5 h':`il y a ${2+i%9} min`,since:{}};
    if(i===4)v.soh=64;
    if(i%2)v.porte=false; if(i%3!==0)v.cale=false; if(i%4===0)v.mvt=false; if(i%5===0)v.fumee=false; if(i%7===0)v.trappe=false;
    if(i%3===0){v.sol=Math.round(R(20,160));v.solE=Math.round(R(150,600))}
    if(i===18)v.since.gsm='depuis 9 h 10';
    V[id]=v;
    const s=serOf(id);v.battS=last(s.batt);v.hum=i===32?78:last(s.hum);v.pres=last(s.pres);
    if(i===32)v.since.hum='depuis 3 jours';
  });
  V.b3.trappe=false;
})();
function serOf(id){
  if(SER[id])return SER[id];
  let h=0;for(const c of id)h=(h*31+c.charCodeAt(0))%100000;
  const base=12.55+(h%30)/100;
  SER[id]={batt:series(h+7,(i,r)=>base+.13*sun(i)+(r-.5)*.05),hum:series(h+8,(i,r)=>56+(h%12)+2*Math.sin(i/24*2*Math.PI)+(r-.5)*1.4),pres:series(h+9,(i,r)=>1019-Math.max(0,i-96)*.19+(r-.5)*.5)};
  return SER[id];
}
const equipped=()=>S.boats.filter(b=>V[b.id]||b.id==='b1');
const withData=()=>S.boats.filter(b=>V[b.id]);
const RANK={crit:0,warn:1,off:2,ok:3};
function boatIssues(id){return devicesOf(id).filter(d=>d.s[0]!=='ok').length+(V[id]&&!online(id)?0:0)}
function oppList(){
  const L=[...OPP];
  withData().forEach(b=>{const v=V[b.id];if(OPP.some(o=>o.b===b.id))return;
    if(v.soh<70)L.push({b:b.id,sig:`Santé batterie ${v.soh} %`,sv:'warn',p:'Batterie de service neuve, pose comprise',pr:'≈ 420 €'});
    else if(v.next-v.eh<=10)L.push({b:b.id,sig:`Révision ${v.next} h dans ${v.next-v.eh} h`,sv:'warn',p:'Contrat d’entretien annuel',pr:'Sur devis'});
    else if(v.hum>75)L.push({b:b.id,sig:`Humidité cabine ${nf(v.hum)} %`,sv:'warn',p:'Déshumidificateur + hivernage surveillé',pr:'Sur devis'});
  });
  return L;
}
const SHOPK=['porte','trappe','mvt','cale','antiM','antiA','battS','quai'];
const eqCount=k=>withData().filter(b=>V[b.id][k]!==undefined).length;
const DEVDEF={directeur:'battS',commercial:'battS',technicien:'battS',atelier:'eh'};
const DIST={
  battS:[['< 11,8 V',v=>v.battS<11.8,1],['11,8 à 12,2',v=>v.battS>=11.8&&v.battS<12.2,1],['12,2 à 12,5',v=>v.battS>=12.2&&v.battS<12.5],['12,5 à 12,8',v=>v.battS>=12.5&&v.battS<12.8],['12,8 V et +',v=>v.battS>=12.8]],
  battM:[['< 12,2 V',v=>v.battM<12.2,1],['12,2 à 12,5',v=>v.battM>=12.2&&v.battM<12.5],['12,5 à 12,8',v=>v.battM>=12.5&&v.battM<12.8],['12,8 V et +',v=>v.battM>=12.8]],
  quai:[['Branché',v=>v.quai],['Débranché',v=>!v.quai,1]],
  sol:[['< 50 W',v=>v.sol<50],['50 à 150 W',v=>v.sol>=50&&v.sol<150],['150 W et +',v=>v.sol>=150]],
  eh:[['10 h ou moins',v=>v.next-v.eh<=10,1],['11 à 50 h',v=>v.next-v.eh>10&&v.next-v.eh<=50],['51 à 150 h',v=>v.next-v.eh>50&&v.next-v.eh<=150],['plus de 150 h',v=>v.next-v.eh>150]],
  carb:[['< 15 %',v=>v.carb<15,1],['15 à 50 %',v=>v.carb>=15&&v.carb<50],['50 à 100 %',v=>v.carb>=50]],
  eau:[['< 25 %',v=>v.eau<25],['25 à 50 %',v=>v.eau>=25&&v.eau<50],['50 à 75 %',v=>v.eau>=50&&v.eau<75],['75 % et +',v=>v.eau>=75]],
  noires:[['< 40 %',v=>v.noires<40],['40 à 80 %',v=>v.noires>=40&&v.noires<=80],['> 80 %',v=>v.noires>80,1]],
  cale:[['Sec',v=>!v.cale],['Eau détectée',v=>v.cale,1]],
  porte:[['Fermée',v=>!v.porte],['Ouverte',v=>v.porte,1]],
  mvt:[['Aucun mouvement',v=>!v.mvt],['Mouvement',v=>v.mvt,1]],
  fumee:[['Pas de fumée',v=>!v.fumee],['Fumée',v=>v.fumee,1]],
  hum:[['< 60 %',v=>v.hum<60],['60 à 75 %',v=>v.hum>=60&&v.hum<=75],['> 75 %',v=>v.hum>75,1]],
  pres:[['< 1 005',v=>v.pres<1005],['1 005 à 1 010',v=>v.pres>=1005&&v.pres<1010],['1 010 et +',v=>v.pres>=1010]],
  gsm:[['0 à 1 barre',v=>v.gsm<=1,1],['2 à 3 barres',v=>v.gsm>=2&&v.gsm<=3],['4 à 5 barres',v=>v.gsm>=4]]
};

/* ======================= Tableau de bord : des cases qui se déplient, différentes pour chaque métier ======================= */
S.dtab={directeur:'jour',commercial:'opp',technicien:'alertes',atelier:'rev'};
S.capAll=false; S.acc={};
const card=(h,sub,body,tot)=>`<section class="card"><div class="card-h"><div><h3>${h}</h3>${sub?`<div class="sub">${sub}</div>`:''}</div>${tot?`<div class="total"><small>${tot[0]}</small><b>${tot[1]}</b></div>`:''}</div><div class="card-b">${body}</div></section>`;
const TABS={
  directeur:()=>{const al=alerts(),crit=al.filter(a=>a.sev==='crit'),open=S.tasks.filter(t=>!t.done).length,h=health();return [
    {id:'jour',l:'Ma journée',v:`${open}`,s:open?`tâche${open>1?'s':''} à faire aujourd’hui`:'Tout est traité',st:open?'':'ok',body:()=>myDay()},
    {id:'parc',l:'État du parc',v:h.ok?'OK':`${h.acts.length}`,s:h.ok?'Parc en bonne santé':'points pour revenir au vert',st:h.ok?'ok':'warn',body:()=>`
      <div class="banner"><div class="ico">${ic('mail',20)}</div><div style="flex:1;min-width:200px"><b>Votre bilan du lundi est arrivé</b><div class="muted" style="font-size:13px">Semaine du 2 au 8 novembre : 11 tâches traitées, 3 à venir.</div></div><a class="btn btn-out btn-sm" href="#bilan">Voir le bilan</a></div>
      <div class="grid g2">${parc()}${card('Bateaux connectés','Boîtiers qui envoient leurs données',`<div class="muted">${offline().length} boîtier${offline().length>1?'s':''} hors ligne, ${S.boats.filter(b=>b.status!=='Vendu').length} bateaux en mise en service ou en stock. Le technicien suit le détail.</div>`,['Total',`${connected()} / ${equipped().length}`])}</div>`},
    {id:'alertes',l:'Alertes capteurs',v:`${al.length}`,s:`dont ${crit.length} critique${crit.length>1?'s':''}`,st:crit.length?'crit':'warn',body:()=>`
      ${crit.map(a=>`<div class="health warn"><div class="ico">${ic('alert',20,2.2)}</div><div style="flex:1;min-width:0"><b>${a.b.name} : ${a.d.n.toLowerCase()} ${a.val}</b><span style="font-size:13px">${a.txt}. Le technicien est prévenu.</span></div><a class="btn btn-out btn-xs" href="#capteurs" data-capboat="${a.b.id}">Voir les capteurs</a></div>`).join('')}
      <div class="grid g2">
      ${card('Alertes par semaine','12 dernières semaines, tout le parc',barChart({items:WEEKS.map((w,i)=>({l:w,v:ALW[i],c:i===11?'cur':'',tip:`alertes · semaine ${w.slice(1)}${i===11?' (en cours)':''}`,show:i===11})),max:8,ticks:[0,2,4,6,8],fmt:v=>`${v}`,label:'Nombre d’alertes capteurs par semaine'})+'<div class="chart-note">Barre claire : semaine en cours.</div>',['Cette semaine',last(ALW)])}
      ${card('D’où viennent les alertes','90 derniers jours, par famille',hbars([{l:'Batteries',v:14},{l:'Boîtier et réseau',v:9},{l:'Moteur',v:6},{l:'Météo et humidité',v:5},{l:'Sécurité',v:3},{l:'Réservoirs',v:3}],14,v=>`${v}`)+'<div class="chart-note">Les batteries arrivent en tête : souvent le courant de quai coupé.</div>',['Total',40])}
      </div>`},
    {id:'perf',l:'Ventes et statut',v:`${statusCrit().filter(c=>c.v>=c.seuil).length} / 3`,s:'critères du statut atteints',st:'',body:()=>`<div class="grid g3">
      ${card('Mes ventes','À l’heure actuelle',barChart({items:[{l:'Livraison',v:1},{l:'Transféré',v:3},{l:'Reprises',v:6}].map(i=>({...i,show:true,tip:i.l})),max:6,ticks:[0,2,4,6],fmt:v=>`${v}`,label:'Mes ventes',h:200})+'<div class="chart-note">5 bateaux vendus en 2026.</div>',['Total',10])}
      ${card('Ma concession','Statut T4 2026',statusCrit().map(c=>`<div class="metric"><span>${c.k}</span><span class="v">${c.v} %</span><div class="mbar"><i style="width:${c.v}%;background:${c.v>=c.seuil?'var(--green)':'var(--orange)'}"></i><u style="left:${c.seuil}%"></u></div></div>`).join('')+'<a class="btn btn-ghost btn-sm" href="#concession">Voir le détail</a>')}
      ${card('Délai de réponse','Messages clients, 30 jours','<div class="muted">Objectif réseau : moins de 4 h.</div>',['Moyen','2 h 10'])}</div>`}
  ]},
  commercial:()=>{const E=withData().length,SH=shop(),OP=oppList(),toEquip=SH.reduce((s,x)=>s+(E-x[2]),0);const SAL=[380,0,950,1420,2100,1680,760,310,540,890,180],M=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.'];return [
    {id:'opp',l:'Ventes à proposer',v:`${OP.length}`,s:'repérées par les capteurs',st:'ok',body:()=>card('Ventes repérées par les capteurs','Le boîtier voit ce dont le bateau a besoin. Vous le proposez au bon moment.',OP.slice(0,S.oppAll?99:6).map(o=>{const b=boat(o.b);return `<div class="opp">
      <div style="min-width:0"><b style="font-weight:600">${b.name}</b> <span class="muted">· ${b.owner}</span><div style="margin-top:4px;display:flex;gap:6px;align-items:center;flex-wrap:wrap"><span class="sdot is-${o.sv}"></span><span style="font-size:13.5px">${o.sig}</span></div></div>
      <div style="min-width:0"><span class="muted" style="font-size:12.5px">À proposer</span><div style="font-weight:500">${o.p} · <span class="pr">${o.pr}</span></div></div>
      ${S.sent[sentKey(o.b,o.k||('opp:'+o.p))]?`<span class="chip c-green">${ic('check',13,2.4)} Proposé</span>`:`<button class="btn btn-out btn-xs" data-propose="${o.b}|opp|${encodeURIComponent(o.p)}">Proposer au client</button>`}</div>`}).join('')+(OP.length>6?`<button class="btn btn-ghost more" data-oppall>${S.oppAll?'Afficher moins':`Afficher les ${OP.length-6} autres`}</button>`:''))},
    {id:'ventes',l:'Capteurs et services vendus',v:'9 210 €',s:'en 2026, à fin octobre',st:'',body:()=>card('Capteurs et services vendus','Par mois, 2026',barChart({items:SAL.map((v,i)=>({l:M[i],v,c:i===10?'cur':'',tip:`${M[i]} 2026${i===10?' (en cours)':''}`})),max:2500,ticks:[0,500,1000,1500,2000,2500],tf:v=>v?nf(v/1000,1)+' k':'0',fmt:v=>nf(v)+' €',label:'Ventes de capteurs et services par mois'})+'<div class="chart-note">Le pic du printemps correspond aux remises à l’eau. Novembre est en cours.</div>',['Total','9 210 €'])},
    {id:'equip',l:'Capteurs à poser',v:`${toEquip}`,s:'sur les bateaux du parc',st:'warn',body:()=>card('Équipement du parc',`Bateaux équipés sur ${E}, par capteur vendu`,hbars(SH.map(s=>({l:s[0].replace('Capteur d’ouverture de ','').replace('Capteur de ','').replace('Capteur antivol pour ','Antivol ').replace(/^./,c=>c.toUpperCase()),v:s[2],tip:`bateaux équipés sur ${E} · ${s[0]}`})),E,v=>`${v} / ${E}`)+'<div class="chart-note">Plus la barre est courte, plus il reste de bateaux à équiper.</div>')},
    {id:'cat',l:'Catalogue',v:`${SH.length}`,s:'capteurs sans fil à vendre',st:'',body:()=>card('Catalogue des capteurs Seanapps','Sans fil (Bluetooth), pour un bateau déjà équipé du boîtier',`<div class="cat">${SH.map(s=>`<div class="it"><div class="row"><b style="font-weight:500">${s[0]}</b><span style="font-variant-numeric:tabular-nums;font-weight:600;white-space:nowrap">${s[1]}</span></div><div class="row"><span class="muted" style="font-size:12.5px">${s[3]} · à proposer à ${E-s[2]} bateau${E-s[2]>1?'x':''}</span>${E-s[2]>0?`<button class="btn btn-out btn-xs" data-propose="|${s[4]}">Proposer au client</button>`:''}</div></div>`).join('')}</div>`)}
  ]},
  technicien:()=>{const al=alerts(),crit=al.filter(a=>a.sev==='crit').length,off=Object.keys(V).filter(id=>!online(id)),todo=S.boats.filter(b=>b.status==='Mise en service');return [
    {id:'alertes',l:'Alertes ouvertes',v:`${al.length}`,s:`dont ${crit} critique${crit>1?'s':''}`,st:crit?'crit':'warn',body:()=>alertsCard()},
    {id:'retour',l:'À voir au retour',v:`${retItems().length}`,s:(()=>{const n=retItems().filter(x=>x.back).length;return n?`dont ${n} bateau${n>1?'x':''} revenu${n>1?'s':''} au port`:'bateaux en mer, non urgent'})(),st:retItems().some(x=>x.back)?'warn':'',body:()=>`<section class="card"><div class="card-b">${retSection()}</div></section>`},
    {id:'diag',l:'Diagnostic batterie',v:`${nf(V.b2.battS,1)} V`,s:'Princess 2 · batterie de service',st:'crit',body:()=>card('Batterie de service · Princess 2','Tension sur 7 jours, une mesure par heure',battChart('b2')+'<div class="chart-note">Diagnostic : la prise de quai est débranchée depuis lundi 18 h. La batterie perd environ 0,06 V par heure. Survolez la courbe pour lire chaque heure.</div>',['Maintenant',`${nf(V.b2.battS,1)} V`])},
    {id:'boitiers',l:'Boîtiers hors ligne',v:`${off.length}`,s:off.map(id=>boat(id).name).join(', ')||'Aucun',st:off.length?'warn':'ok',body:()=>card('Boîtiers à vérifier',`Seulement ceux qui posent problème · les ${withData().filter(b=>online(b.id)&&V[b.id].hubB>=65).length} autres envoient bien leurs données`,`<div style="overflow-x:auto"><table class="st"><thead><tr><th>Bateau</th><th>Réseau</th><th class="num">Batt. boîtier</th><th>Dernier envoi</th></tr></thead><tbody>
      ${S.boats.filter(b=>V[b.id]?(!online(b.id)||V[b.id].hubB<65):b.status==='Vendu'||b.id==='b1').map(b=>{const v=V[b.id];return v?`<tr><td><span class="sdot ${online(b.id)?'is-ok':'is-warn'}"></span> ${esc(b.name)}</td><td>${v.gsm} / 5</td><td class="num">${v.hubB} %</td><td>${v.lastSeen}</td></tr>`:`<tr><td><span class="sdot is-off"></span> ${b.name}</td><td colspan="3" class="muted">${NOBOX[b.id]}</td></tr>`}).join('')}</tbody></table></div>`)},
    {id:'mes',l:'Mises en service',v:`${todo.length}`,s:'boîtiers à activer ou installer',st:'',body:()=>card('Mises en service en cours','Le boîtier doit être activé avant la livraison',todo.map(b=>`<div class="act"><span class="b" style="background:var(--blue)"></span><div style="flex:1;min-width:0"><b style="font-weight:500">${b.name}</b><div class="muted" style="font-size:12.5px">${b.steps.filter(Boolean).length} étapes sur 5 · ${NOBOX[b.id]||'Boîtier activé'}</div></div><a class="btn btn-out btn-xs" href="#bateaux" data-go-boat="${b.id}">Voir la fiche</a></div>`).join(''))}
  ]},
  atelier:()=>{const LOAD=[58,66,77,52,40,30],WK=['S46','S47','S48','S49','S50','S51'];const eng=Object.keys(V).map(id=>({b:boat(id),v:V[id]})).sort((a,b)=>(a.v.next-a.v.eh)-(b.v.next-b.v.eh));const soon=eng.filter(e=>e.v.next-e.v.eh<=10);return [
    {id:'rev',l:'Révisions bientôt',v:`${soon.length}`,s:soon.length<=2?soon.map(e=>e.b.name.split(' (')[0]).join(' et ')+' · moins de 10 h':'bateaux à moins de 10 h de la révision',st:'warn',body:()=>card('Heures moteur avant révision',`Les 8 révisions les plus proches sur ${eng.length} bateaux`,eng.slice(0,8).map(e=>{const p=Math.min(100,e.v.eh/e.v.next*100),r=e.v.next-e.v.eh;return `<div class="metric" data-tip="${r} h restantes|${esc(e.b.name)} · ${e.v.eh} h sur ${e.v.next} h"><span>${e.b.name} <span class="muted" style="font-size:12.5px">· révision à ${e.v.next} h</span></span><span class="v">${nf(e.v.eh)} h</span><div class="mbar"><i style="width:${p}%;background:${r<=10?'var(--orange)':'var(--bar-2)'}"></i></div></div>`}).join('')+'<div class="chart-note">Orange : moins de 10 heures avant la révision. Il faut planifier un créneau.</div><a class="btn btn-ghost btn-sm" href="#capteurs" data-dev="eh">Voir tous les bateaux</a>')},
    {id:'charge',l:'Charge semaine 48',v:'110 %',s:'77 h prévues pour 70 h',st:'crit',body:()=>card('Charge de l’atelier','Heures de travail prévues par semaine',barChart({items:LOAD.map((v,i)=>({l:WK[i],v,c:v>70?'over':'',tip:`prévues · semaine ${WK[i].slice(1)}${v>70?' · au-dessus de la capacité':''}`,show:true})),max:90,ticks:[0,30,60,90],fmt:v=>v+' h',ref:{v:70,l:'Capacité 70 h'},label:'Charge de l’atelier par semaine'})+`<div class="legend"><span><i style="background:var(--bar-2)"></i>Heures prévues</span><span><i style="background:var(--orange)"></i>Au-dessus de la capacité</span></div>`,['Capacité','70 h'])},
    {id:'plan',l:'Planning',v:`${PLAN.length}`,s:'interventions sur 2 semaines',st:'',body:()=>card('Planning des interventions','Créées à partir des capteurs et des inspections',PLAN.map(p=>{const b=boat(p.b);return `<div class="plan"><span class="d">${p.d}</span><div style="min-width:0"><b style="font-weight:600">${b.name}</b> <span class="muted">· ${b.owner}</span><div style="font-size:13.5px">${p.t}</div></div><span class="chip ${p.st==='crit'?'c-red':'c-yellow'}">${p.o}</span></div>`}).join(''))},
    {id:'pieces',l:'Pièces à prévoir',v:'3',s:'à commander cette semaine',st:'',body:()=>card('Pièces à prévoir','D’après le planning',[['Kit vidange + filtres','Mate (Simulation 22), Fastkiti','2 kits'],['Batterie de service 12 V AGM','Test Boat (santé 62 %)','1'],['Déshumidificateur 12 V','Princess 1','1']].map(r=>`<div class="act"><span class="b" style="background:var(--blue)"></span><div style="flex:1;min-width:0"><b style="font-weight:500">${r[0]}</b><div class="muted" style="font-size:12.5px">${r[1]}</div></div><span style="font-variant-numeric:tabular-nums;font-weight:600">${r[2]}</span></div>`).join(''))}
  ]}
};
function vDashboard(){
  const ro=roleOf(S.role),T=TABS[S.role](),cur=S.dtab[S.role],t=T.find(x=>x.id===cur);
  return `<div class="top"><div class="h1">Tableau de bord</div>${roleTabs()}</div>
  <div class="wrap"><p class="role-intro"><b>Vue ${ro.l}.</b> ${ro.d} Tapez sur une case pour l’ouvrir.</p>
    <div class="grid g4" role="tablist" aria-label="Sections du tableau de bord">${T.map(x=>{const on=x.id===cur,chip=x.st==='crit'?'<span class="chip c-red">Alerte</span>':x.st==='warn'?'<span class="chip c-orange">À surveiller</span>':x.st==='ok'?'<span class="chip c-green">OK</span>':'';
      return `<button class="card tile ${on?'on':''}" data-dtab="${x.id}" role="tab" aria-selected="${on}" aria-expanded="${on}">
        <div class="tile-b"><h3>${x.l}</h3><b class="tile-v">${x.v}</b><div class="sub">${x.s}</div></div>
        <div class="tile-f">${chip}<span class="tile-o">${on?'Masquer':'Voir le détail'} <span class="xch ${on?'open':''}">${ic('chev',16)}</span></span></div>
      </button>`}).join('')}</div>
    ${t?`<div class="panel" role="tabpanel">${t.body()}</div>`:`<div class="hint">${ic('grid',18)} Tapez sur une case pour voir le détail.</div>`}
    <div class="proto-note">Prototype · données d’exemple (compte de test)</div></div>`;
}

/* ======================= Capteurs : familles repliables, filtrées par métier ======================= */
const CHARTS_FOR={technicien:['batt','hum','pres','res'],atelier:['batt','res'],commercial:['batt','hum'],directeur:['batt','pres']};
function acc(key,title,meta,body,defOpen){
  const open=S.acc[key]!==undefined?S.acc[key]:defOpen;
  return `<section class="acc ${open?'open':''}"><button class="acc-h" data-acc="${key}" data-def="${defOpen?1:0}" aria-expanded="${open}"><span class="acc-t"><b>${title}</b>${meta?`<span>${meta}</span>`:''}</span><span class="chev">${ic('chev',18,2)}</span></button>${open?`<div class="acc-b">${body()}</div>`:''}</section>`;
}

/* = fin */

/* ======================= Bateaux : liste qui tient la charge + fiche à onglets ======================= */
Object.assign(S,{bq:'',bf:'all',bsort:'grav',blim:20,bpage:0,bfOpen:false,capBoat:null,ficheOpen:true,ftab:null,dev:null,cf:'all',clim:15,alAll:false,oppAll:false});
const BF=[
  {id:'all',l:'Tous',t:()=>true},
  {id:'crit',l:'Alerte',t:b=>boatState(b.id)==='crit'},
  {id:'warn',l:'À surveiller',t:b=>boatState(b.id)==='warn'},
  {id:'off',l:'Sans données',t:b=>!V[b.id]||!online(b.id)},
  {id:'mes',l:'Mise en service / stock',t:b=>b.status!=='Vendu'}
];
function boatList(){
  const q=norm(S.bq.trim()),f=BF.find(x=>x.id===S.bf);
  let L=S.boats.filter(b=>f.t(b)&&(!q||norm(b.name+' '+b.owner+' '+(b.model||'')+' '+(b.hin||'')).includes(q)));
  const st=b=>{const s=boatState(b.id);return V[b.id]&&!online(b.id)&&s==='ok'?'warn':s};
  if(S.bsort==='grav')L.sort((a,b)=>RANK[st(a)]-RANK[st(b)]||a.name.localeCompare(b.name,'fr'));
  else if(S.bsort==='nom')L.sort((a,b)=>a.name.localeCompare(b.name,'fr'));
  else if(S.bsort==='rev')L.sort((a,b)=>(V[a.id]?V[a.id].next-V[a.id].eh:1e6)-(V[b.id]?V[b.id].next-V[b.id].eh:1e6));
  return L;
}

function updateBoats(){const el=document.getElementById('blist');if(el)el.innerHTML=boatRowsHTML();const c=document.getElementById('bfil');if(c)c.innerHTML=bfChips();}
const bfChips=()=>BF.map(f=>`<button class="fchip" data-bf="${f.id}" aria-pressed="${S.bf===f.id}">${f.l} <span>${S.boats.filter(f.t).length}</span></button>`).join('');




/* ======================= Capteurs : un capteur, tous les bateaux ======================= */
function capRows(d){
  return withData().map(b=>{const v=V[b.id];if(v[d.k]===undefined)return null;return {b,v,s:d.st(v)}}).filter(Boolean)
    .sort((a,c)=>RANK[a.s[0]]-RANK[c.s[0]]||a.b.name.localeCompare(c.b.name,'fr'));
}


/* = fin */

/* ======================= Fiche bateau › Capteurs : le bateau en plan + son journal ======================= */
S.zone={};
const ZONES=[
  {id:'elec',l:'Électricité',i:'zap',devs:['battS','quai','sol'],p:[118,130]},
  {id:'moteur',l:'Salle moteur',i:'cog',devs:['eh','battM','carb'],p:[190,92]},
  {id:'reserv',l:'Réservoirs',i:'droplet',devs:['eau','noires'],p:[190,168]},
  {id:'pont',l:'Poste de pilotage',i:'compass',devs:['gsm','pres'],p:[300,130]},
  {id:'cale',l:'Cale',i:'waves',devs:['cale'],p:[395,182]},
  {id:'cabine',l:'Cabine',i:'bed',devs:['hum','porte','mvt','fumee'],p:[430,104]}
];
const HULL='M58,130 C58,74 84,50 160,46 L392,42 C470,42 536,82 568,130 C536,178 470,218 392,218 L160,214 C84,210 58,186 58,130 Z';
const DECK='M76,130 C76,84 98,64 162,61 L388,58 C454,58 508,90 536,130 C508,170 454,202 388,202 L162,199 C98,196 76,176 76,130 Z';
function zoneInfo(id,z){
  const v=V[id],ds=DEV.filter(d=>z.devs.includes(d.k)&&v[d.k]!==undefined).map(d=>({...d,s:d.st(v)}));
  const st=!ds.length?'none':ds.some(d=>d.s[0]==='crit')?'crit':ds.some(d=>d.s[0]==='warn')?'warn':'ok';
  const key=ds.find(d=>d.s[0]===st)||ds[0];
  return {ds,st,key,missing:z.devs.filter(k=>v[k]===undefined)};
}
const STC={crit:'var(--red)',warn:'var(--orange)',ok:'var(--green)',none:'var(--ink-3)'};
const STL={crit:'Alerte',warn:'À surveiller',ok:'OK',none:'Pas de capteur'};

/* Un seul cercle « réaliste » pour chaque capteur, dans le style des pastilles de l'app :
   - jauge sur le cercle : charge batterie, humidité, heures moteur, production solaire ;
   - liquide à l'intérieur du cercle : réservoirs (eau, carburant, eaux noires) et cale ;
   - repère d'aiguille pour le baromètre ;
   - icône qui change avec l'état : porte, prise, présence, fumée, soleil, niveau de batterie. */
const LIQ={eau:'var(--blue)',noires:'#8a6d3b',carb:'#d08a00',cale:'var(--red)'};
function sensorLook(k,v){
  const cl=x=>Math.round(Math.max(0,Math.min(100,x))),L={p:100,icon:null,liq:null,lc:null,mark:null};
  if(k==='battS'||k==='battM'){L.p=cl(k==='battS'&&v.soc!=null?v.soc:(v[k]-11.6)/1.2*100);L.icon=v[k]<11.8?'batwarn':L.p>66?'batfull':L.p>33?'batmed':'batlow';}
  else if(k==='quai')L.icon=v.quai?'plug':'unplug';
  else if(k==='sol'){L.p=cl(v.sol/200*100);L.icon=v.sol>0?'sun':'sundim';}
  else if(k==='eh'){L.p=cl(v.eh/v.next*100);L.icon='gauge';}
  else if(k==='carb'||k==='eau'||k==='noires'){L.liq=cl(v[k]);L.lc=LIQ[k];L.icon=k==='carb'?'fuel':k==='noires'?'toilet':'droplet';}
  else if(k==='cale'){L.liq=v.cale?45:0;L.lc=LIQ.cale;L.icon='waves';}
  else if(k==='porte')L.icon=v.porte?'dooro':'doorc';
  else if(k==='mvt')L.icon='person';
  else if(k==='fumee')L.icon=v.fumee?'flame':'smoke';
  else if(k==='hum'){L.p=cl(v.hum);L.icon='droplets';}
  else if(k==='gsm'){L.p=cl(v.gsm/5*100);L.icon=sigIc(v.gsm);}
  else if(k==='hubB'){L.p=cl(v.hubB);L.icon=v.hubB>66?'batfull':v.hubB>33?'batmed':'batlow';}
  else if(k==='sat'){L.p=cl(v.sat/12*100);L.icon='satellite';}
  else if(k==='tc'){L.p=cl((v.tc+5)/40*100);L.icon='thermo';}
  else if(k==='pres'){L.mark=Math.max(0,Math.min(1,(v.pres-980)/60));L.icon='cloudsun';}
  return L;
}
let _dotN=0;
/* Éléments SVG centrés en 0,0 (rayon r) : réutilisés par le plan et par les listes */
function dotG(L,st,r,icon){
  const c=st==='ok'?'var(--ink-3)':(STC[st]||STC.none),id='dq'+(++_dotN),ri=r-2,is=Math.round(r*1.05);
  let g=`<circle class="ring" r="${r}" style="stroke:${L.p<100||L.mark!=null?'var(--line)':c}"/>`;
  if(L.liq!=null&&L.liq>0){const y=ri-2*ri*L.liq/100,w=ri/2;
    g+=`<clipPath id="${id}"><circle r="${ri}"/></clipPath><path clip-path="url(#${id})" class="liq" style="fill:${st==='ok'?'var(--line)':L.lc}" d="M${-ri},${y} q${w/2},-2 ${w},0 t${w},0 t${w},0 t${w},0 V${ri} H${-ri} Z"/>`;}
  if(L.p<100)g+=`<circle class="ring-p" r="${r}" pathLength="100" transform="rotate(-90)" style="stroke:${c};stroke-dasharray:${L.p} 100"/>`;
  if(L.mark!=null){const a=(-225+270*L.mark)*Math.PI/180;
    g+=`<circle class="ring-p" r="${r}" pathLength="100" transform="rotate(135)" style="stroke:${c};stroke-dasharray:${75*L.mark} 100"/><circle class="mark" cx="${r*Math.cos(a)}" cy="${r*Math.sin(a)}" r="${Math.max(2.5,r*.17)}" style="fill:${c}"/>`;}
  g+=`<svg x="${-is/2}" y="${-is/2}" width="${is}" height="${is}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${I[icon||L.icon]||I.info}</svg>`;
  return g;
}
/* Pastille HTML autonome (listes, cartes capteur) */
function sDot(k,v,st,size,label){
  const r=size/2-2.5,L=sensorLook(k,v);
  return `<svg class="sdot" width="${size}" height="${size}" style="width:${size}px;height:${size}px" viewBox="${-size/2} ${-size/2} ${size} ${size}"${label?` role="img" aria-label="${esc(label)}"`:' aria-hidden="true"'}>${label?`<title>${esc(label)}</title>`:''}${dotG(L,st,r)}</svg>`;
}
function boatPlan(b){
  const v=V[b.id],info=ZONES.map(z=>({z,...zoneInfo(b.id,z)}));
  const cur=S.zone[b.id]||(info.find(i=>i.st==='crit')||info.find(i=>i.st==='warn')||info[0]).z.id;
  const pins=info.map(i=>{const [x,y]=i.z.p,on=i.z.id===cur,val=i.key?i.key.main(v):'Pas de capteur',L=i.key?sensorLook(i.key.k,v):{p:100};
    return `<g class="pin ${on?'on':''} st-${i.st}" data-zone="${i.z.id}" tabindex="0" role="button" aria-pressed="${on}" aria-label="${esc(i.z.l)} : ${esc(val)}, ${STL[i.st]}" data-tip="${esc(val)}|${esc(i.z.l)} · ${STL[i.st]}" transform="translate(${x} ${y})">
      ${i.st==='crit'||i.st==='warn'?`<circle class="halo" r="27" style="fill:${STC[i.st]}"/>`:''}
      ${dotG(L,i.st,19,L.icon||i.z.i)}
    </g>`}).join('');
  const svg=`<svg class="hull-svg" viewBox="30 20 570 220" role="group" aria-label="Le bateau ${esc(b.name)} vu de dessus">
    <path d="${HULL}" class="hull"/>
    <path d="${DECK}" class="deck"/>
    <line x1="70" y1="130" x2="552" y2="130" class="keel"/>
    <rect x="86" y="84" width="150" height="92" rx="16" class="cockpit"/>
    <path d="M300,72 L452,72 C478,72 492,96 492,130 C492,164 478,188 452,188 L300,188 Z" class="cabin"/>
    <path d="M286,86 C276,104 276,156 286,174" class="glass"/>
    ${pins}
  </svg>`;
  const list=info.map(i=>{const on=i.z.id===cur,val=i.key?i.key.main(v):'—';
    return `<button class="zrow ${on?'on':''}" data-zone="${i.z.id}" aria-pressed="${on}">
      ${i.key?sDot(i.key.k,v,i.st,38):`<span class="zi st-none" style="--zc:${STC.none}">${ic(i.z.i,18)}</span>`}
      <span class="zt"><b>${esc(i.z.l)}${i.ds.length>1?`<span class="zmini">${i.ds.filter(d=>d!==i.key).map(d=>sDot(d.k,v,d.s[0],20,d.n+' : '+d.main(v))).join('')}</span>`:''}</b><span class="muted">${i.key?esc(i.key.n):'Aucun capteur installé'}</span></span>
      <span class="zv"><b>${esc(val)}</b><span class="zst st-${i.st}"><i style="background:${STC[i.st]}"></i>${STL[i.st]}</span></span>
    </button>`}).join('');
  const zi=info.find(i=>i.z.id===cur);
  return {svg,list,zi};
}
function journal(b){
  const v=V[b.id];
  if(b.id==='b2')return [['mar. 10 · 11 h','Batterie de service sous 11,8 V','crit'],['mar. 10 · 10 h 12','Message du client : « une alerte batterie s’affiche »','info'],['mar. 10 · 6 h','Batterie de service sous 12,2 V','warn'],['lun. 9 · 18 h','Prise de quai débranchée','warn'],['dim. 8 · 16 h 40','Retour au port après 2 h 10 de moteur','ok']];
  const E=devicesOf(b.id).filter(d=>d.s[0]!=='ok').map(d=>[v.since&&v.since[d.k]?v.since[d.k]:'récemment',`${d.n} : ${d.s[1].toLowerCase()}`,d.s[0]]);
  let h=0;for(const c of b.id)h+=c.charCodeAt(0);
  E.push([`dernier envoi`,`Le boîtier a envoyé ses valeurs ${v.lastSeen}`,online(b.id)?'ok':'warn']);
  if(v.porte!==undefined)E.push([`sam. 7 · ${9+h%4} h ${10+h%40}`,'Porte ouverte puis fermée : propriétaire à bord','info']);
  E.push([`dim. 8 · ${14+h%3} h`,`Sortie en mer · ${1+h%3} h ${10+h%45} de moteur`,'ok']);
  E.push(['ven. 6 · 13 h','Batterie de service chargée à 100 %','ok']);
  return E;
}
function tabCapteurs(b){
  const v=V[b.id],ro=roleOf(S.role);S.cb=b.id;
  if(!v)return `<div class="blk offline"><div class="medal">${ic('sigoff',28,1.6)}</div><div style="flex:1;min-width:200px"><b>${esc(b.name)} n’envoie pas encore de données</b><div class="muted">${NOBOX[b.id]}</div></div>${b.steps?`<button class="btn btn-out btn-sm" data-ftab="suivi">Voir la mise en service</button>`:''}</div>`;
  const {svg,list,zi}=boatPlan(b);
  const J=journal(b);
  const CH4={
    batt:()=>card('Batterie de service','Tension, une mesure par heure',battChart(b.id),['Maintenant',`${nf(v.battS,1)} V`]),
    hum:()=>card('Humidité de la cabine','En %, une mesure par heure',humChart(b.id),['Maintenant',`${nf(v.hum)} %`]),
    res:()=>card('Réservoirs','Niveau actuel',barChart({items:[['Carburant','carb'],['Eau douce','eau'],['Eaux noires','noires']].filter(r=>v[r[1]]!=null).map(r=>({l:r[0],v:v[r[1]],show:true,tip:r[0]})),max:100,ticks:[0,25,50,75,100],tf:t=>t+' %',fmt:t=>t+' %',label:'Niveau des réservoirs',h:210})),
    pres:()=>card('Pression atmosphérique','En hPa',presChart(b.id),['Maintenant',`${nf(v.pres)} hPa`])
  };
  return `<div class="bview">
    <div class="blk plan-blk"><div class="row"><h4>Le bateau, zone par zone</h4><span class="muted" style="font-size:12.5px">Tapez sur une pastille ou une ligne</span></div>
      <div class="bplan"><div class="hullwrap">${svg}<div class="hlegend">${['ok','warn','crit','none'].map(s=>`<span><i style="background:${STC[s]}"></i>${STL[s]}</span>`).join('')}</div></div><div class="zlist">${list}</div></div></div>
  </div>
  <div class="bview2"><div class="blk"><div class="row"><h4>${esc(zi.z.l)}</h4>${stChip(zi.st==='none'?'off':zi.st)}</div>
    ${zi.ds.length?`<div class="dev-grid" style="margin-top:12px;grid-template-columns:repeat(auto-fill,minmax(230px,1fr))">${zi.ds.map(d=>devCard(d,v)).join('')}</div>`:''}
    ${zi.missing.length?`<div class="${S.role==='commercial'?'warn-note':'muted'}" style="font-size:13px;margin-top:10px">${S.role==='commercial'?ic('euro',16):''}<span>Pas de capteur ici pour : ${zi.missing.map(k=>DEV.find(d=>d.k===k).n.toLowerCase()).join(', ')}.${S.role==='commercial'?' C’est une vente possible.':''}</span></div>`:''}
  </div>
  <div class="blk"><h4>Journal du bateau</h4><ol class="jrnl">${J.map(e=>`<li class="is-${e[2]}"><span class="jd">${esc(e[0])}</span><span>${esc(e[1])}</span></li>`).join('')}</ol></div></div>
  <div class="accs">${acc('courbes','Courbes et historique','<span>7 jours, mois ou tout l’historique · graphiques ou vue d’ensemble</span>',()=>`<div id="explorer" data-boat="${b.id}">${explorerHTML(b.id)}</div>${CHARTS_FOR[S.role].includes('res')?`<div class="grid g2">${CH4.res()}</div>`:''}`,true)}</div>`;
}

/* ======================= Capteurs : la grille du parc (bateaux × capteurs) ======================= */
const COLS={
  technicien:['battS','quai','gsm','cale','battM','hum','porte','eh','carb','noires'],
  atelier:['eh','battM','battS','carb','noires','cale','hum','quai','gsm','porte'],
  commercial:['cale','porte','mvt','battS','hum','eh','quai','gsm','carb','noires'],
  directeur:['battS','quai','cale','gsm','eh','hum','porte','battM','carb','noires']
};
const SHORT={battS:['Batt. service','V'],battM:['Batt. moteur','V'],quai:['Prise de quai',''],eh:['Révision moteur',''],cale:['Cale',''],porte:['Porte',''],mvt:['Mouvement',''],hum:['Humidité',''],carb:['Carburant',''],noires:['Eaux noires',''],gsm:['Réseau',''],eau:['Eau douce',''],pres:['Pression','hPa'],fumee:['Fumée',''],sol:['Solaire','']};
function cellVal(k,v){
  switch(k){case'battS':return nf(v.battS,1);case'battM':return nf(v.battM,1);case'quai':return v.quai?'Branché':'Coupé';case'eh':return (v.next-v.eh)+' h';case'cale':return v.cale?'Eau':'Sec';
  case'porte':return v.porte?'Ouverte':'Fermée';case'mvt':return v.mvt?'Oui':'Non';case'hum':return nf(v.hum)+' %';case'carb':return v.carb+' %';case'noires':return v.noires+' %';case'gsm':return v.gsm+'/5';default:return DEV.find(d=>d.k===k).main(v)}
}
function vCapteursGrid(){
  const ro=roleOf(S.role),cols=COLS[S.role],k=S.dev||null;
  const B=withData();
  const worst=b=>anyState(b.id);
  let rows=B.map(b=>({b,w:worst(b)})).filter(r=>S.cf==='all'||(S.cf==='pred'?predOf(r.b.id).length>0:S.cf==='sea'?atSea(r.b.id):r.w===S.cf)).sort(parcCmp);
  const tot=rows.length,shown=rows.slice(0,S.clim+5);
  const colBad=c=>B.filter(b=>V[b.id][c]!==undefined&&DEV.find(d=>d.k===c).st(V[b.id])[0]!=='ok').length;
  const colMiss=c=>B.filter(b=>V[b.id][c]===undefined).length;
  const RL=Object.values(REALS).map(R=>({R,w:anyState(R.id)})),cnt=s=>B.filter(b=>worst(b)===s).length+RL.filter(x=>x.w===s).length;
  const isCom=S.role==='commercial';
  /* Une carte par bateau (même style que les cartes capteurs) */
  const bcard=({b})=>{const v=V[b.id],ds=cols.filter(c=>v[c]!==undefined).map(c=>{const d=DEV.find(x=>x.k===c);return {c,d,s:d.st(v)}});
    const all=devicesOf(b.id),bad=all.filter(d=>d.s[0]!=='ok').sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]]),w=worst(b),top=bad[0];
    const miss=isCom?cols.filter(c=>v[c]===undefined&&PROD[c]&&!S.sent[sentKey(b.id,c)]):[];
    const bc=top?{c:top.k,d:top,s:top.s}:null;
    const dots=cols.filter(c=>v[c]===undefined||DEV.find(x=>x.k===c).st(v)[0]!=='ok').map(c=>{if(v[c]===undefined)return `<span class="bmiss ${isCom&&PROD[c]?'sell':''}" data-tip="${isCom&&PROD[c]?'À proposer':'Pas de capteur'}|${esc(b.name)} · ${esc(DEV.find(d=>d.k===c).n)}">—</span>`;const d=DEV.find(x=>x.k===c),st=d.st(v);return `<span class="bdot ${c===k?'on':''}" data-gosen="${b.id}|${c}" role="button" tabindex="0" aria-label="Voir la courbe : ${esc(d.n)}" data-tip="${esc(d.main(v))} · ${esc(st[1])}|${esc(b.name)} · ${esc(d.n)}">${sDot(c,v,st[0],34)}</span>`}).join('');
    return `<article class="scard st-${w}">
      <div class="sc-h"><span class="sc-boat st-${w}">${ic('boat',20)}</span><b><a class="sc-name" href="#capteurs" data-capboat="${b.id}" title="Voir les capteurs de ce bateau">${esc(b.name)}</a></b>${deferred(b.id)?retChip():`<span class="sc-badge b-${bc?bc.s[0]:'ok'}">${ic(STI[bc?bc.s[0]:'ok'],16)} ${bc?esc((SHORT[bc.c]||[bc.d.n])[0]):STL.ok}</span>`}</div>
      ${top?`<div class="sc-v sc-vt">${esc(top.n)} : ${esc(top.main(v))}${ttlTag(b.id,top.k)}</div>
      <p class="sc-d">${esc(top.s[1])+(bad.length>1?` · et ${bad.length-1} autre${bad.length>2?'s':''} point${bad.length>2?'s':''} à regarder`:'')}</p>`:''}${S.pmode==='fondu'?predInline(b.id):''}${top?locLine(b.id):''}${gpsTag(b.id)}${w!=='ok'?suiviHTML(b.id):''}
      ${dots?`<div class="bdots">${dots}</div>`:''}
      <div class="sc-b">${miss.length?`<button class="btn btn-ghost btn-sm" data-propose="${b.id}|${miss[0]}">Proposer un capteur</button>`:`<a class="btn btn-ghost btn-sm" href="#bateaux" data-go-boat="${b.id}">Voir la fiche</a>`}<a class="btn btn-out btn-sm" href="#capteurs" data-capboat="${b.id}">Voir les capteurs</a></div>
    </article>`};
  const rcard=R=>{const rows=realRows(R.id);rows.forEach(r=>rRow(r,false));const bad=rows.filter(r=>r.st==='crit'||r.st==='warn').sort((p,q)=>RANK[p.st]-RANK[q.st]),w=bad.some(r=>r.st==='crit')?'crit':bad.length?'warn':'ok',nv=R.raw.filter(x=>x[3]!=null).length,top=bad[0];
    return `<article class="scard st-${w} real">
      <div class="sc-h"><span class="sc-boat st-${w}">${ic('boat',20)}</span><b><a class="sc-name" href="#capteurs" data-capboat="${R.id}" title="Voir les capteurs de ce bateau">${esc(R.name)}</a></b></div>
      ${top||!nv?`<div class="sc-v sc-vt">${top?`${esc(top.n)} : ${esc(top.val)}`:'Liste des capteurs'}</div>
      <p class="sc-d">${top?esc(top.why):'Export de la base Seanapps, sans dernière valeur pour la plupart des capteurs.'}</p>`:''}${top?locLine(R.id):''}
      <div class="sc-b"><a class="btn btn-ghost btn-sm" href="#bateaux" data-go-boat="${R.id}">Voir la fiche</a><a class="btn btn-out btn-sm" href="#capteurs" data-capboat="${R.id}">Voir les capteurs</a></div>
    </article>`};
  /* Vue en ligne : un tableau, une ligne par bateau */
  const stPill=(w,l)=>`<span class="lpill p-${w}"><i></i>${esc(l)}</span>`;
  const lcell=(id,name,sub)=>`<td class="lboat"><span class="sc-boat">${ic('boat',18)}</span><span><a class="sc-name" href="#capteurs" data-capboat="${id}" title="Voir les capteurs de ce bateau">${esc(name)}</a><small>${esc(sub)}</small></span></td>`;
  const lacts=()=>'';
  const brow=({b})=>{const v=V[b.id],all=devicesOf(b.id),bad=all.filter(d=>d.s[0]!=='ok').sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]]),top=bad[0];
    const ds=cols.filter(c=>v[c]!==undefined).map(c=>{const d=DEV.find(x=>x.k===c);return {c,d,s:d.st(v)}}),bc=ds.filter(x=>x.s[0]!=='ok').sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]])[0];
    const dots=cols.filter(c=>v[c]!==undefined&&DEV.find(x=>x.k===c).st(v)[0]!=='ok').map(c=>{const d=DEV.find(x=>x.k===c),st=d.st(v);return `<span class="bdot" data-gosen="${b.id}|${c}" role="button" tabindex="0" aria-label="Voir la courbe : ${esc(d.n)}" data-tip="${esc(d.main(v))} · ${esc(st[1])}|${esc(b.name)} · ${esc(d.n)}">${sDot(c,v,st[0],38)}</span>`}).join('');
    return `<tr class="lrow" data-capboat="${b.id}"><td class="tsel"><label class="tsel-l"><input type="checkbox" data-tsel="${b.id}" ${S.tour.has(b.id)?'checked':''} aria-label="Ajouter ${esc(b.name)} à la tournée"></label></td>${lcell(b.id,b.name,b.owner)}
      <td>${top?`<b class="lval st-${top.s[0]}">${esc(top.n)} : ${esc(top.main(v))}${ttlTag(b.id,top.k)}</b><small>${esc(top.s[1])}${bad.length>1?` · +${bad.length-1}`:''}</small>`+locLine(b.id,'sm')+orphTag(b.id)+gpsTag(b.id)+(S.pmode==='fondu'?predInline(b.id):''):'<span class="muted">—</span>'+gpsTag(b.id)+(S.pmode==='fondu'?predInline(b.id):'')}</td>
      <td><div class="bdots">${dots||'<span class="muted">—</span>'}</div></td>
      <td class="muted">${esc(v.lastSeen)}</td>
      <td>${bc?stPill(bc.s[0],(SHORT[bc.c]||[bc.d.n])[0]):stPill('ok','OK')}</td>${lacts(b.id)}</tr>`};
  const rrow=R=>{const rows=realRows(R.id);rows.forEach(r=>rRow(r,false));const bad=rows.filter(r=>r.st==='crit'||r.st==='warn').sort((p,q)=>RANK[p.st]-RANK[q.st]),top=bad[0];
    return `<tr class="lrow" data-capboat="${R.id}"><td class="tsel"></td>${lcell(R.id,R.name,R.serial?'Boîtier '+R.serial:'Export base Seanapps')}
      <td>${top?`<b class="lval st-${top.st}">${esc(top.n)} : ${esc(top.val)}</b><small>${esc(top.why)}${bad.length>1?` · +${bad.length-1}`:''}</small>`+locLine(R.id,'sm'):'<span class="muted">—</span>'}</td>
      <td><span class="muted">—</span></td><td class="muted">—</td>
      <td>${top?stPill(top.st,top.n):stPill('ok','OK')}</td>${lacts(R.id)}</tr>`};
  const list=`<div class="lwrap"><table class="ltab"><thead><tr><th class="tsel"><span class="sr">Tournée</span></th><th>Bateau</th><th>Problème</th><th>Dernier envoi</th><th>État</th><th><span class="sr">Actions</span></th></tr></thead>
    <tbody>${shown.map(r=>lrow2(r.b.id,r.b.name,r.b.owner,r.w)).join('')}${RL.filter(x=>S.cf==='all'||x.w===S.cf).map(x=>lrow2(x.R.id,x.R.name,x.R.serial?'Boîtier '+x.R.serial:'Export base Seanapps',x.w)).join('')}</tbody></table></div>`;
  /* Vue tableau (colonnes par état) : Alerte, À surveiller, OK */
  const kcard=({b,w})=>{const v=V[b.id],all=devicesOf(b.id),bad=all.filter(d=>d.s[0]!=='ok').sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]]),top=bad[0];
    const ds=cols.filter(c=>v[c]!==undefined).map(c=>{const d=DEV.find(x=>x.k===c);return {c,d,s:d.st(v)}}),bc=ds.filter(x=>x.s[0]!=='ok').sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]])[0];
    const dots=cols.filter(c=>v[c]!==undefined&&DEV.find(x=>x.k===c).st(v)[0]!=='ok').map(c=>{const d=DEV.find(x=>x.k===c),st=d.st(v);return `<span class="bdot" data-gosen="${b.id}|${c}" role="button" tabindex="0" aria-label="Voir la courbe : ${esc(d.n)}" data-tip="${esc(d.main(v))} · ${esc(st[1])}|${esc(b.name)} · ${esc(d.n)}">${sDot(c,v,st[0],38)}</span>`}).join('');
    return `<article class="kcard" data-capboat="${b.id}">
      ${bc?`<span class="lpill p-${bc.s[0]}"><i></i>${esc((SHORT[bc.c]||[bc.d.n])[0])}</span>`:''}
      <b class="kname">${esc(b.name)}</b>
      ${top?`<p class="kd">${esc(top.n)} : ${esc(top.main(v))}${ttlTag(b.id,top.k)} · ${esc(top.s[1])}</p>${locLine(b.id,'sm')}`:`<p class="kd">${esc(b.owner)}</p>`}
      <div class="kf">${dots?`<div class="bdots">${dots}</div>`:'<span></span>'}<span class="muted">${ic('clock',14)} ${esc(v.lastSeen)}</span></div>
    </article>`};
  const krcard=R=>{const rows=realRows(R.id);rows.forEach(r=>rRow(r,false));const bad=rows.filter(r=>r.st==='crit'||r.st==='warn').sort((p,q)=>RANK[p.st]-RANK[q.st]),top=bad[0];
    return {w:anyState(R.id),h:`<article class="kcard" data-capboat="${R.id}">
      ${top?`<span class="lpill p-${top.st}"><i></i>${esc(top.n)}</span>`:''}
      <b class="kname">${esc(R.name)}</b>
      <p class="kd">${top?`${esc(top.val)} · ${esc(top.why)}`:esc(R.serial?'Boîtier '+R.serial:'Export base Seanapps')}</p>${top?locLine(R.id,'sm'):''}
    </article>`}};
  const reals=Object.values(REALS).map(R=>({w:anyState(R.id),R}));
  const board=`<div class="kboard">${[['crit','Alerte'],['warn','À surveiller'],['ok','OK']].filter(([s])=>S.cf==='all'||S.cf==='pred'||S.cf===s).map(([s,l])=>{const R=reals.filter(x=>x.w===s),Bs=rows.filter(r=>r.w===s);
    return `<section class="kcol k-${s}"><div class="kcol-h"><span class="kdot"></span><b>${l}</b><span class="kn">${R.length+Bs.length}</span></div>
      <div class="kcol-b">${Bs.map(r=>kcard2(r.b.id,r.b.name,r.w)).join('')}${R.map(x=>kcard2(x.R.id,x.R.name,x.w)).join('')}${R.length||Bs.length?'':'<p class="muted kempty">Aucun bateau</p>'}</div></section>`}).join('')}</div>`;
  const mx=`${S.cview==='suivi'?suiviBoard():S.cview==='liste'?list:S.cview==='tableau'?board:gridV2(rows,RL)}
    ${S.cview==='liste'&&tot>shown.length?`<button class="btn btn-ghost more" data-cmore>Afficher 15 bateaux de plus · ${tot-shown.length} restants</button>`:''}`;
  let zoom='';
  if(k){
    const d=DEV.find(x=>x.k===k),R=capRows(d),E=B.length,c=s=>R.filter(r=>r.s[0]===s).length;
    const dist=(DIST[d.k]||[]).map(([l,f,bad])=>({l,v:R.filter(r=>f(r.v)).length,c:bad?'over':'',show:true,tip:`bateau(x) · ${l}`}));
    const top=Math.ceil(Math.max(4,...dist.map(x=>x.v))/4)*4;
    zoom=`<section class="card zoom"><div class="card-h"><div><h3>${esc(d.n)} sur tout le parc</h3><div class="sub">${esc(d.what)}</div></div><button class="btn btn-ghost btn-icon" data-dev="" style="margin-left:auto" title="Fermer la comparaison" aria-label="Fermer la comparaison">${ic('x',16)}</button></div>
      <div class="card-b zoom-b">
        <div class="zstats">${[['Équipés',`${R.length} / ${E}`,''],['En alerte',c('crit'),c('crit')?'crit':''],['À surveiller',c('warn'),c('warn')?'warn':''],['Sans capteur',E-R.length,isCom&&E-R.length?'sell':'']].map(x=>`<div class="zs ${x[2]?'is-'+x[2]:''}"><small>${x[0]}</small><b>${x[1]}</b></div>`).join('')}
          ${d.why[S.role]?`<div class="why2"><b>Pour le ${ro.l.toLowerCase()} :</b> ${esc(d.why[S.role])}</div>`:''}
          <div class="codes">${d.raw.map(r=>`<span class="code">${esc(r)}</span>`).join('')}</div></div>
        <div style="min-width:0">${barChart({items:dist,max:top,ticks:[0,top/4,top/2,top*3/4,top],fmt:v=>`${v}`,label:'Répartition des bateaux',h:200})}<div class="legend"><span><i style="background:var(--bar-2)"></i>Normal</span><span><i style="background:var(--orange)"></i>Hors seuil</span></div></div>
      </div></section>`;
  }
  return `<div class="top"><div class="h1">Capteurs</div>${infoBtn()}${roleTabs()}<div class="seg cvseg" role="group" aria-label="Affichage du parc">${[['cartes','grid','Grille'],['liste','list','Liste'],['tableau','board','Tableau'],['carte','pin','Carte'],['suivi','clip','Suivi']].map(([id,i,l])=>`<button data-cview2="${id}" aria-pressed="${(S.cview||'cartes')===id}">${ic(i,16)} ${l}</button>`).join('')}</div></div>
  <div class="wrap">
    <p class="role-intro">${{suivi:'Une colonne par étape de prise en charge : glissez une carte ou utilisez « ⋯ » pour la déplacer.',carte:'Touchez un bateau sur la carte pour voir ses données et quoi faire.',tableau:'Une colonne par état : touchez une carte pour voir les capteurs du bateau.',liste:'Une ligne par bateau, les problèmes en premier : touchez une ligne pour voir ses capteurs.'}[S.cview]||'Une carte par bateau, les problèmes en premier : touchez une carte pour voir ses capteurs.'}</p>
    ${S.pmode==='bloc'?predSection(PRED,true):''}
    ${zoom}
    ${S.cview==='carte'?parcMapHTML():`<section class="card"><div class="card-b" style="display:flex;flex-direction:column;gap:12px">
      <div class="cfbar">
        <div class="seg cfseg" role="group" aria-label="Filtrer par état">${[['all','Tous',B.length+RL.length],['crit','Alerte',cnt('crit')],['warn','À surveiller',cnt('warn')],['ok','OK',cnt('ok')],['sea','En navigation',B.filter(b=>atSea(b.id)).length]].concat(S.pmode==='fondu'&&S.offer>=3?[['pred','Pannes probables',PRED.length]]:[]).map(([id,l,n])=>`<button data-cf="${id}" aria-pressed="${S.cf===id}">${id==='pred'?ic('sparkle',14)+' ':''}${l} <span class="cfn">${n}</span></button>`).join('')}</div>
        <label class="cmpsel srtsel"><span class="sr">Trier</span><select id="srtsel"><option value="g" ${S.usort?'':'selected'}>Trier : gravité</option><option value="u" ${S.usort?'selected':''}>Trier : le plus urgent d’abord</option></select></label><label class="cmpsel">${ic('pulse',18)}<span class="sr">Comparer un capteur sur tout le parc</span><select id="cmpsel"><option value="">Comparer un capteur sur le parc…</option>${cols.map(c=>`<option value="${c}" ${c===k?'selected':''}>${esc(DEV.find(d=>d.k===c).n)}</option>`).join('')}</select></label>
      </div>
      ${mx}
      <div class="muted" style="font-size:12.5px">${S.boats.length-B.length} bateaux n’envoient pas de données (stock, mise en service) et ne sont pas affichés.</div>
    </div></section>`}
    <div class="proto-note">Prototype · essai, prévisions de l’IA : <button class="linkbtn" data-pmode="fondu" aria-pressed="${S.pmode==='fondu'}">dans les bateaux</button> ou <button class="linkbtn" data-pmode="bloc" aria-pressed="${S.pmode==='bloc'}">en bloc</button> · ${S.boats.length} bateaux d’exemple. Le guide des 169 capteurs est dans le bouton ⓘ, en haut de la page.</div>
  </div>`;
}

/* ======================= Détail capteurs d'un bateau : résumé + journal, puis 5 familles ======================= */
const XROW=[
  {k:'gsm',n:'Réseau du boîtier',x:'sig'},
  {k:'hubB',n:'Batterie du boîtier',x:'hubB',main:v=>v.hubB+' %',st:v=>v.hubB<50?['warn','Boîtier sur batterie interne']:ST_OK('Alimenté')},
  {k:'sat',n:'Position GPS',x:'sat',main:v=>v.sat+' satellites',st:v=>v.sat<4?['warn','Position imprécise']:ST_OK('Position précise')},
  {k:'tc',n:'Température cabine',x:'temp',main:v=>v.tc+' °C',st:v=>v.tc<3?['warn','Risque de gel']:ST_OK('Normale')}
];
const CFAM=[
  {id:'systeme',l:'Système',sub:'Le boîtier Seanapps : réseau, alimentation, position',i:'signal',rows:['gsm','hubB','sat']},
  {id:'energie',l:'Énergie',sub:'Batteries, courant du port, solaire',i:'zap',rows:['battS','battM','quai','sol']},
  {id:'securite',l:'Sécurité',sub:'Porte, présence, eau dans la cale, fumée',i:'shield',rows:['porte','mvt','cale','fumee']},
  {id:'environnement',l:'Environnement',sub:'L’air dans la cabine et la météo',i:'droplets',rows:['hum','tc','pres']},
  {id:'usage',l:'Usage',sub:'Moteur et réservoirs : comment le bateau est utilisé',i:'gauge',rows:['eh','carb','eau','noires']}
];
const XOF={battS:'batt',hum:'hum',pres:'pres',tc:'temp',gsm:'sig'};
function famRows(v,f){return f.rows.map(k=>{const d=DEV.find(x=>x.k===k),xr=XROW.find(x=>x.k===k);
  if(v[k]===undefined)return null;const r={k,n:(xr&&xr.n)||d.n,x:(xr&&xr.x)||XOF[k]||k,main:(xr&&xr.main)||d.main,stf:(xr&&xr.st)||d.st};r.s=r.stf(v);return r}).filter(Boolean);}

/* Carte capteur (style « fiche ») : pastille + nom + badge d'état, 2 encadrés, la valeur en titre, une phrase, 2 boutons */
const STI={ok:'check',warn:'alert',crit:'alert',none:'info'};
function sCard(o){
  return `<article class="scard ${o.on?'on':''} st-${o.st}">
    <div class="sc-h">${o.dot}<b>${esc(o.n)}</b><span class="sc-badge b-${o.st}">${ic(STI[o.st],14)} ${esc(o.badge)}</span></div>
    <div class="sc-boxes"><div>${ic('pulse',16)}<span class="muted">Mesure</span><b>${esc(o.type)}</b></div><div>${ic('clock',16)}<span class="muted">Mise à jour</span><b>${esc(o.upd)}</b></div></div>
    <div class="sc-v">${esc(o.val)}</div>
    <p class="sc-d">${esc(o.desc)}</p>
    <div class="sc-b"><button class="sc-btn" data-cview="${o.key}" data-cfam="${o.fam}">${ic('eye',16)} Voir la courbe</button><button class="sc-btn dark" data-csen="${o.key}" data-cfam="${o.fam}" aria-pressed="${!!o.on}">${ic(o.on?'x':'share',16)} ${o.on?'Retirer':'Croiser'}</button></div>
  </article>`;}
const MTFR={voltage_volts:'Tension',current_ampere:'Courant',temperature_celsius:'Température',temperature_kelvin:'Température',speed_mps:'Vitesse',relative_percentage:'Niveau / charge',relative_humidity:'Humidité',boolean_connected:'Branché ou non',boolean_power:'Allumé ou non',boolean_activated:'Alarme oui / non',boolean_open:'Ouvert ou fermé',length_meters:'Distance',capacity_liters:'Volume',power_dbm:'Signal radio',rssi_lookup:'Réseau mobile',gps_integer:'Nombre',angular_velocity_rpm:'Régime',time_hours:'Compteur d’heures',pressure_mbar:'Pression',pressure_hpa:'Pression',angle_radians:'Angle',rate_liters_per_hour:'Débit'};
function capDetail(b){
  const v=V[b.id];S.cb=b.id;
  const fams=CFAM.map(f=>({...f,rs:famRows(v,f)})).filter(f=>f.rs.length);
  const all=fams.flatMap(f=>f.rs.map(r=>({...r,f:f.id})));
  const bad=all.filter(r=>r.s[0]!=='ok').sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]]);
  const J=journal(b);
  const row=(r,f,on,attr)=>`<button class="zrow ${on?'on':''}" ${attr} aria-pressed="${on}">
      ${sDot(r.k,v,r.s[0],38)}
      <span class="zt"><b>${esc(r.n)}</b><span class="muted">${esc(r.s[1])}${(v.since||{})[r.k]?' · '+esc(v.since[r.k]):''}</span></span>
      <span class="zv"><b>${esc(r.main(v))}</b><span class="zst"><i style="background:${STC[r.s[0]]}"></i>${STL[r.s[0]]}</span></span>
    </button>`;
  const nextRev=v.next&&v.eh!=null?v.next-v.eh:null;
  const brief=bad.length?`<section class="blk cbrief">
      <div class="zlist cbad">${bad.map(r=>row(r,r.f,false,`data-csen="${r.x}" data-cfam="${r.f}"`)).join('')}</div>${contactActs(b.id)}
    </section>`:'';
  const jr=`<section class="blk"><h4>Journal de bord</h4><ol class="jrnl">${J.map(e=>`<li class="is-${e[2]}"><span class="jd">${esc(e[0])}</span><span>${esc(e[1])}</span></li>`).join('')}</ol></section>`;
  const famHTML=fams.map(f=>{const act=S.ex.grp===f.id,nb=f.rs.filter(r=>r.s[0]!=='ok').length,worst=f.rs.some(r=>r.s[0]==='crit')?'crit':nb?'warn':'ok';
    return `<section class="blk cfam" id="fam-${f.id}"><div class="row"><div><h4 class="fh4">${esc(f.l)}${infoFamBtn(f.id)}</h4><div class="muted" style="font-size:12.5px">${esc(f.sub)}</div></div>${worst==='ok'?`<span class="muted" style="font-size:12.5px">${f.rs.length} capteur${f.rs.length>1?'s':''} · tout est normal</span>`:stChip(worst)}</div>
      <div class="zlist cgrid">${f.rs.map(r=>row(r,f.id,act&&S.ex.show.includes(r.x),`data-csen="${r.x}" data-cfam="${f.id}"`)).join('')}</div>
      ${act&&S.ex.show.length?`<div id="explorer" class="cexp" data-boat="${b.id}">${explorerHTML(b.id)}</div>`:`<div class="muted chint">Touchez un capteur pour voir sa courbe${f.rs.length>1?', plusieurs pour les croiser':''}.</div>`}
    </section>`}).join('');
  const bb=berthBanner(b.id),left=bb+brief;
  return `<div class="ctop${left?'':' solo'}">${left?`<div class="cleft">${left}</div>`:''}${jr}</div>${S.pmode==='bloc'?predSection(PRED.filter(p=>p.id===b.id),false):predBoat(b.id)}${kitCard(b)}${famHTML}`;
}
document.addEventListener('click',e=>{const cv=e.target.closest('[data-cview]');if(cv){const k=cv.dataset.cview,f=cv.dataset.cfam;S.ex.grp=f;S.ex.show=[k];S.ex.mode='cartes';S.ex.z=null;if(typeof hideTip==='function')hideTip();render();const ex=document.getElementById('explorer');if(ex)ex.scrollIntoView({behavior:'smooth',block:'center'});return}
  const el=e.target.closest('[data-csen]');if(!el)return;
  const k=el.dataset.csen,f=el.dataset.cfam,fromBrief=!!el.closest('.cbrief');
  if(S.ex.grp!==f){S.ex.grp=f;S.ex.show=[k];S.ex.mode='cartes';S.ex.z=null}
  else if(fromBrief){if(!S.ex.show.includes(k))S.ex.show=[...S.ex.show,k]}
  else S.ex.show=S.ex.show.includes(k)?S.ex.show.filter(x=>x!==k):[...S.ex.show,k];
  if(!S.ex.show.length)S.ex.grp=null;
  if(typeof hideTip==='function')hideTip();render();
  const sec=document.getElementById('fam-'+f);if(sec&&fromBrief)sec.scrollIntoView({behavior:'smooth',block:'start'});
  else{const ex=document.getElementById('explorer');if(ex&&S.ex.show.includes(k))ex.scrollIntoView({behavior:'smooth',block:'nearest'});}
});

/* ======================= Données réelles : bateaux issus de l'export de la base Seanapps ======================= */
const REALS={
  r1:{id:'r1',name:'Bateau le plus équipé',owner:'Export base Seanapps · nom non fourni',raw:[["energy", "Board Voltage", "voltage_volts", null], ["environment", "Front Port Cabin Temperature", "temperature_celsius", null], ["environment", "Front STBD Cabin Temperature", "temperature_celsius", null], ["environment", "Rear Port cabin Temperature", "temperature_celsius", null], ["environment", "Rear STBD cabin Temperature", "temperature_celsius", null], ["environment", "SOG (from Raymarine screen)", "speed_mps", "0.07"], ["environment", "Speed Water Referenced (from DST810 sensor)", "speed_mps", null], ["environment", "Water Temperature", "temperature_kelvin", null], ["other", "Battery status", "relative_percentage", "90.0"], ["other", "Battery status", "relative_percentage", null], ["other", "Battery status", "relative_percentage", null], ["other", "Battery status", "relative_percentage", null], ["other", "Battery status", "relative_percentage", null], ["other", "Battery status", "relative_percentage", null], ["other", "Battery status", "relative_percentage", null], ["other", "Battery status", "relative_percentage", null], ["other", "Connection Status", "boolean_connected", null], ["other", "Front Port Cabin Humidity", "relative_humidity", null], ["other", "Front STBD  Cabin Humidity", "relative_humidity", null], ["other", "Hub Battery", "relative_percentage", null], ["other", "NMEA Instruments", "boolean_power", null], ["other", "Rear Port cabin Humidity", "relative_humidity", null], ["other", "Rear STBD cabin Humidity", "relative_humidity", null], ["other", "Shore Power", "boolean_connected", null], ["other", "State of Charge", "relative_percentage", null], ["other", "Water Depth", "length_meters", null], ["other", "Water usage", "capacity_liters", null], ["safety", "Bilge sensor", "boolean_activated", null], ["safety", "Water sensor", "boolean_activated", null], ["system", "BLE status", "power_dbm", "0.0"], ["system", "GSM Signal strength", "rssi_lookup", null], ["system", "Number of GPS Satellites", "gps_integer", null], ["system", "Signal strength", "power_dbm", null], ["system", "Signal strength", "power_dbm", null], ["system", "Signal strength", "power_dbm", null], ["system", "Signal strength", "power_dbm", null], ["system", "Signal strength", "power_dbm", null], ["system", "Signal strength", "power_dbm", null], ["system", "Signal strength", "power_dbm", null], ["system", "Signal strength", "power_dbm", null], ["usage", "Black water Level", "relative_percentage", null], ["usage", "Black water Level", "relative_percentage", null], ["usage", "Black Water Level 1", "relative_percentage", null], ["usage", "Engine Speed (Port)", "angular_velocity_rpm", null], ["usage", "Engine Speed (STBD)", "angular_velocity_rpm", null], ["usage", "Engine Temperature (Port)", "temperature_kelvin", null], ["usage", "Engine Temperature (STBD)", "temperature_kelvin", null], ["usage", "Fresh Water level 1", "relative_percentage", null], ["usage", "Fuel Level (Port)", "relative_percentage", null], ["usage", "Genset Speed", "angular_velocity_rpm", null], ["usage", "Genset Temperature", "temperature_kelvin", null], ["usage", "Genset Total Engine hours", "time_hours", null], ["usage", "Port storage status", "boolean_open", null], ["usage", "Skipper cabin door status", "boolean_open", null], ["usage", "STBD storage status", "boolean_open", null]]},
  r2:{id:'r2',name:'Bateau 682ad9b3',owner:'Export base Seanapps · identifiant 682ad9b3-7722-42c1-8912-4d2aada5151f',raw:[["energy", "Battery Board Current", "current_ampere", "0.0"], ["energy", "Board Voltage", "voltage_volts", "27.031"], ["energy", "Bow Thruster Battery", "voltage_volts", "26.8"], ["energy", "Engine Voltage (Port)", "voltage_volts", "12.519"], ["energy", "Engine Voltage (STBD)", "voltage_volts", "12.502"], ["energy", "Generator battery", "voltage_volts", "13.28"], ["environment", "Air pressure", "pressure_mbar", "1013.63"], ["environment", "Air pressure", "pressure_mbar", "1012.55"], ["environment", "AWA", "angle_radians", "2.6873"], ["environment", "AWS", "speed_mps", "4.01"], ["environment", "Temperature", "temperature_celsius", "17.4"], ["environment", "Temperature", "temperature_celsius", "17.2"], ["environment", "Water Temperature", "temperature_kelvin", "293.49"], ["other", "Battery Board State Of Charge", "relative_percentage", "100.0"], ["other", "Battery status", "relative_percentage", "100.0"], ["other", "Battery status", "relative_percentage", "50.0"], ["other", "Connection Status", "boolean_connected", "0.0"], ["other", "Hub Battery", "relative_percentage", "100.0"], ["other", "Hub Battery", "relative_percentage", "100.0"], ["other", "Humidity", "relative_humidity", "43.3"], ["other", "Humidity", "relative_humidity", "43.8"], ["other", "NMEA Instruments", "boolean_power", "0.0"], ["other", "Water Depth", "length_meters", "2.04"], ["safety", "Bilge sensor", "boolean_activated", "0.0"], ["safety", "Status", "boolean_activated", "0.0"], ["system", "BLE status", "power_dbm", "-66.0"], ["system", "BLE status", "power_dbm", "-81.0"], ["system", "GSM Signal strength", "rssi_lookup", "29.0"], ["system", "Number of GPS Satellites", "gps_integer", "29.0"], ["system", "Signal strength", "power_dbm", "0.0"], ["system", "Signal strength", "power_dbm", "-62.0"], ["usage", "Engine Hours (Port)", "time_hours", "637.8214"], ["usage", "Engine Hours (STBD)", "time_hours", "637.3715"], ["usage", "Engine Speed (Port)", "angular_velocity_rpm", "799.0"], ["usage", "Engine Speed (STBD)", "angular_velocity_rpm", "800.5"], ["usage", "Engine Temperature (Port)", "temperature_kelvin", "305.15"], ["usage", "Engine Temperature (STBD)", "temperature_kelvin", "303.15"], ["usage", "Fresh water level 1", "relative_percentage", "100.0"], ["usage", "Fresh Water Level 2", "relative_percentage", "100.0"], ["usage", "Fuel Level (Port)", "relative_percentage", "100.0"], ["usage", "Fuel Level (STBD)", "relative_percentage", "88.0"], ["usage", "Fuel Rate (Port)", "rate_liters_per_hour", "0.3"], ["usage", "Fuel Rate (STBD)", "rate_liters_per_hour", "0.3"], ["usage", "Oil Pressure (Port)", "pressure_hpa", "5520.0"], ["usage", "Oil Pressure (STBD)", "pressure_hpa", "5640.0"]]}
};
/* Données réelles importées (real-data.js, généré par scripts/import-sensor-history.mjs depuis data/) :
   remplacent r2, ajoutent r3 à r5, avec un relevé par jour puis par heure pour les courbes */
if(typeof REAL_IMPORT!=='undefined')Object.assign(REALS,REAL_IMPORT.boats);
/* les bateaux aux données réelles se reconnaissent à leur nom */
Object.values(REALS).forEach(R=>{if(!R.name.endsWith(' (réel)'))R.name+=' (réel)';});
const RHIST=typeof REAL_IMPORT!=='undefined'?REAL_IMPORT.history:{};
const RFR={'Board Voltage':'Tension de bord','Front Port Cabin Temperature':'Température cabine avant bâbord','Front STBD Cabin Temperature':'Température cabine avant tribord','Rear Port cabin Temperature':'Température cabine arrière bâbord','Rear STBD cabin Temperature':'Température cabine arrière tribord','SOG (from Raymarine screen)':'Vitesse sur le fond (écran Raymarine)','Speed Water Referenced (from DST810 sensor)':'Vitesse sur l’eau (sonde DST810)','Water Temperature':'Température de l’eau','Battery status':'Piles des capteurs sans fil','Connection Status':'Connexion du boîtier','Front Port Cabin Humidity':'Humidité cabine avant bâbord','Front STBD  Cabin Humidity':'Humidité cabine avant tribord','Rear Port cabin Humidity':'Humidité cabine arrière bâbord','Rear STBD cabin Humidity':'Humidité cabine arrière tribord','Hub Battery':'Batterie du boîtier','NMEA Instruments':'Instruments NMEA','Shore Power':'Prise de quai','State of Charge':'Charge de la batterie','Water Depth':'Profondeur','Water usage':'Consommation d’eau','Bilge sensor':'Eau dans la cale','Water sensor':'Détecteur d’eau','BLE status':'Bluetooth du boîtier','GSM Signal strength':'Réseau mobile','Number of GPS Satellites':'Satellites GPS','Signal strength':'Signal des capteurs sans fil','Black water Level':'Eaux noires','Black Water Level 1':'Eaux noires 1','Engine Speed (Port)':'Régime moteur bâbord','Engine Speed (STBD)':'Régime moteur tribord','Engine Temperature (Port)':'Température moteur bâbord','Engine Temperature (STBD)':'Température moteur tribord','Fresh Water level 1':'Eau douce 1','Fresh water level 1':'Eau douce 1','Fresh Water Level 2':'Eau douce 2','Fuel Level (Port)':'Carburant bâbord','Fuel Level (STBD)':'Carburant tribord','Genset Speed':'Régime groupe électrogène','Genset Temperature':'Température groupe électrogène','Genset Total Engine hours':'Heures du groupe électrogène','Port storage status':'Coffre bâbord','Skipper cabin door status':'Porte cabine skipper','STBD storage status':'Coffre tribord',
  'Battery Board Current':'Courant de la batterie de bord','Bow Thruster Battery':'Batterie du propulseur d’étrave','Engine Voltage (Port)':'Batterie moteur bâbord','Engine Voltage (STBD)':'Batterie moteur tribord','Generator battery':'Batterie du groupe électrogène','Air pressure':'Pression atmosphérique','AWA':'Angle du vent apparent','AWS':'Vitesse du vent apparent','Temperature':'Température','Battery Board State Of Charge':'Charge de la batterie de bord','Humidity':'Humidité','Status':'Alarme (statut)','Engine Hours (Port)':'Heures moteur bâbord','Engine Hours (STBD)':'Heures moteur tribord','Fuel Rate (Port)':'Consommation moteur bâbord','Fuel Rate (STBD)':'Consommation moteur tribord','Oil Pressure (Port)':'Pression d’huile bâbord','Oil Pressure (STBD)':'Pression d’huile tribord',
  'Bow Thruster':'Propulseur d’étrave','Fresh Water Level 1':'Eau douce 1','Generator':'Groupe électrogène','Grey water level 1':'Eaux grises 1','Interior temperature':'Température intérieure','Luftfeuchtigkeit Master Cabin':'Humidité cabine propriétaire','Luftfeuchtigkeit Motorenraum':'Humidité compartiment moteur','Luftfeuchtigkeit Salon':'Humidité du salon','Luftfeuchtigkeit Stbd Cabin':'Humidité cabine tribord','Temperatur Master Cabin':'Température cabine propriétaire','Temperatur Motorenraum':'Température compartiment moteur','Temperatur Salon':'Température du salon','Temperature Stbd Cabin':'Température cabine tribord',
  /* même nom, autre capteur : sur r4 et r5, « Status » est un contact d'ouverture, sur r2 l'alarme */
  'Status|boolean_open':'Ouverture (statut)'};
const RFAM={energy:'energie',environment:'environnement',safety:'securite',system:'systeme',usage:'usage'};
const ROTHER={'Battery status':'systeme','Connection Status':'systeme','Hub Battery':'systeme','NMEA Instruments':'systeme','Shore Power':'energie','State of Charge':'energie','Battery Board State Of Charge':'energie','Water Depth':'environnement','Water usage':'usage'};
const RGROUP=['Battery status','Signal strength'];
const RMT={voltage_volts:{u:'V',d:1,i:'zap'},current_ampere:{u:'A',d:1,i:'zap'},temperature_celsius:{u:'°C',d:1,i:'thermo'},speed_mps:{u:'nd',d:1,i:'compass',f:v=>v*1.94384},temperature_kelvin:{u:'°C',d:0,i:'thermo',f:v=>v-273.15},relative_percentage:{u:'%',d:0,i:'droplet'},relative_humidity:{u:'%',d:0,i:'droplet'},boolean_connected:{bin:['Déconnecté','Connecté'],i:'plug'},boolean_power:{bin:['Éteints','Allumés'],i:'zap'},boolean_activated:{bin:['Rien','Détecté'],i:'shield'},boolean_open:{bin:['Fermé','Ouvert'],i:'doorc'},length_meters:{u:'m',d:1,i:'waves'},capacity_liters:{u:'L',d:0,i:'droplet'},power_dbm:{u:'dBm',d:0,i:'wifi'},rssi_lookup:{u:'/ 31',d:0,i:'wifi'},gps_integer:{u:'satellites',d:0,i:'compass'},angular_velocity_rpm:{u:'tr/min',d:0,i:'gauge'},time_hours:{u:'h',d:0,i:'gauge'},pressure_mbar:{u:'hPa',d:0,i:'gauge'},pressure_hpa:{u:'bar',d:1,i:'gauge',f:v=>v/1000},angle_radians:{u:'°',d:0,i:'compass',f:v=>(v*180/Math.PI+360)%360},rate_liters_per_hour:{u:'L/h',d:1,i:'fuel'}};
/* État d'un capteur réel à partir de sa valeur (règles simples, à affiner avec l'équipe) */
function rState(r,v){
  if(v==null)return ['none','Pas de valeur reçue'];
  if(r.mt==='boolean_connected')return v>=.5?['ok','Connecté']:['warn',/Connection/.test(r.raw)?'Boîtier déconnecté du réseau':'Débranché'];
  if(r.mt==='boolean_activated')return v>=.5?['crit',/Bilge|Water/.test(r.raw)?'Eau détectée':'Alarme déclenchée']:['ok','Rien à signaler'];
  if(r.mt==='voltage_volts'){const sys24=v>18;const lo=sys24?24.2:12.2,cr=sys24?23.6:11.8;return v<cr?['crit','Tension trop basse']:v<lo?['warn','Tension faible']:['ok',sys24?'Circuit 24 V correct':'Tension correcte'];}
  if(r.mt==='relative_percentage'&&/Battery|Hub|State/.test(r.raw))return v<20?['warn','Presque vide']:v<=50?['ok','À moitié']:['ok','Bien chargée'];
  if(r.mt==='relative_percentage'&&/Fuel/.test(r.raw))return v<15?['warn','Réservoir presque vide']:['ok','Niveau correct'];
  if(r.mt==='relative_percentage'&&/Black|Grey/.test(r.raw))return v>80?['warn','Presque plein']:['ok','Niveau correct'];
  if(r.mt==='relative_humidity')return v>75?['warn','Trop humide']:['ok','Air sain'];
  if(r.mt==='angular_velocity_rpm')return v>50?['ok',v<1000?'En marche au ralenti':'En marche']:['ok','Arrêté'];
  if(r.mt==='power_dbm'&&/Signal/.test(r.raw))return ['ok','Signal Bluetooth'];
  if(r.mt==='rssi_lookup')return v<8?['warn','Réseau faible']:['ok',v>=20?'Excellent réseau':'Réseau correct'];
  if(r.mt==='boolean_power')return ['ok',v>=.5?'Sous tension':'Hors tension'];
  if(r.mt==='pressure_hpa')return ['ok','Pression d’huile'];
  return ['ok','Valeur reçue'];
}
/* Valeur d'exemple par type de mesure (courbes, et valeurs manquantes si demandé) */
function rEx(id,raw,mt,i,t){
  const n=t==null?0:hsh(Math.floor(t),i+31)-.5,o=t==null?0:outing(id,t),day=t==null?0:Math.sin(2*Math.PI*((t%24)-9)/24);
  switch(mt){
    case 'voltage_volts':return 12.7+.1*day+n*.05+(o===1?.8:0);
    case 'current_ampere':return o===1?12+n*3:-1.5*day+n*.6;
    case 'temperature_celsius':return 16+i%3+1.5*day+n*.4;
    case 'speed_mps':return /AWS/.test(raw)?3+1.5*Math.sin(2*Math.PI*(t||0)/(24*3))+n*.8:o===1?6+n*1.5:Math.abs(n*.12);
    case 'temperature_kelvin':return /Engine|Genset/.test(raw)?(o===1?353+n*2:288+n):287.2+.4*day+n*.2;
    case 'relative_percentage':return /Battery|Hub|State/.test(raw)?(/State/.test(raw)?82:/Hub/.test(raw)?100:90-(i%4)*6)+n:/Black/.test(raw)?18+i%3*7+n:/Fuel/.test(raw)?55+n:65+n;
    case 'relative_humidity':return 60+i%4*3+3*Math.sin(2*Math.PI*(t||0)/(24*8))+n*1.4;
    case 'boolean_connected':return /Shore/.test(raw)?(o>0?0:1):1;
    case 'boolean_power':return o===1?1:0;
    case 'boolean_activated':return 0;
    case 'boolean_open':return o===.5&&/Skipper/.test(raw)?1:0;
    case 'length_meters':return 3.4+.6*Math.sin(2*Math.PI*(t||0)/12.4)+n*.05;
    case 'capacity_liters':return 1240+(t==null?0:(t-HNOW)*.6);
    case 'power_dbm':return -62-(i%5)*3+n*4;
    case 'rssi_lookup':return 24+n*4;
    case 'gps_integer':return Math.round(12+n*4);
    case 'angular_velocity_rpm':return o===1&&/Engine/.test(raw)?2300+n*200:0;
    case 'time_hours':return t==null?412:412+(t-HNOW)*.02;
    case 'pressure_mbar':return 1013+6*Math.sin(2*Math.PI*(t||0)/(24*5))+n*.4;
    case 'pressure_hpa':return o===1?5000+n*200:0;
    case 'angle_radians':return 2.6+.6*Math.sin(2*Math.PI*(t||0)/30)+n*.2;
    case 'rate_liters_per_hour':return o===1?18+n*4:0;
  }
  return 0;
}
S.rex=false;
const RROWS={};
function realRows(id){
  if(RROWS[id])return RROWS[id];const R=REALS[id],out=[],seen={};
  R.raw.forEach(([cat,raw,mt,val],i)=>{
    const fam=cat==='other'?ROTHER[raw]||(mt==='relative_humidity'?'environnement':'systeme'):RFAM[cat]||'systeme';
    if(RGROUP.includes(raw)&&seen[raw]){seen[raw].ids.push(i);if(val!=null)seen[raw].vals.push(+val);return}
    const r={id,i,key:id+'_'+i,raw,mt,fam,ids:[i],vals:val!=null?[+val]:[],n:RFR[raw+'|'+mt]||RFR[raw]||raw};
    if(RGROUP.includes(raw))seen[raw]=r;
    out.push(r);});
  const tot={};out.forEach(r=>tot[r.n]=(tot[r.n]||0)+1);const k={};out.forEach(r=>{if(tot[r.n]>1){k[r.n]=(k[r.n]||0)+1;r.n+=' '+k[r.n]}});
  out.forEach(r=>{const m=RMT[r.mt]||{u:'',d:0,i:'info'};r.m=m;r.cv=v=>m.f?m.f(v):v;
    XS[r.key]={l:r.n,sub:(m.bin?'Oui / non':'')+(m.bin?' · ':'')+(RHIST[id]?'historique réel':'courbe d’exemple'+(r.vals.length?' finissant sur la vraie valeur':'')),u:m.u||'',d:m.d||0,c:'--s'+(1+r.i%4),bin:m.bin,real:r};});
  return RROWS[id]=out;
}
/* Courbe : forme d'exemple, recalée pour finir sur la dernière valeur réelle */
/* Valeur réelle à l'heure t : interpolée entre deux relevés espacés de 36 h au plus (un relevé par jour, puis par heure),
   tenue pour les oui / non ; rien avant le premier relevé ni dans les trous (capteur muet) */
const RGAP=36*3600;
function histAt(P,t){const sec=t*3600;let lo=0,hi=P.length-1,k=-1;while(lo<=hi){const m=(lo+hi)>>1;if(P[m][0]<=sec){k=m;lo=m+1}else hi=m-1}
  if(k<0)return null;const a=P[k],b=P[k+1];if(!b)return sec-a[0]<=RGAP?a[1]:null;if(b[0]-a[0]>RGAP)return sec-a[0]<=RGAP?a[1]:null;return [a,b]}
function histVal(r,t){const H=RHIST[r.id];if(!H)return undefined;
  const vs=r.ids.map(i=>{const x=histAt(H[i]||[],t);if(x==null||typeof x==='number')return x;const [a,b]=x;return r.m.bin?a[1]:a[1]+(b[1]-a[1])*(t*3600-a[0])/(b[0]-a[0])}).filter(v=>v!=null);
  if(!vs.length)return null;const v=r.cv(vs.reduce((p,q)=>p+q,0)/vs.length);return r.m.bin?(v>=.5?1:0):v;}
/* Date du dernier relevé d'un capteur, affichée quand il est plus ancien que la dernière remontée du bateau */
const RLAST={};
function lastSeenTxt(r){const H=RHIST[r.id];if(!H)return '';
  if(RLAST[r.id]==null)RLAST[r.id]=Math.max(...H.map(P=>P.length?P[P.length-1][0]:0));
  const ts=Math.max(...r.ids.map(i=>{const P=H[i];return P&&P.length?P[P.length-1][0]:0}));
  if(!ts||RLAST[r.id]-ts<RGAP)return '';const d=new Date(ts*1000);return ' · relevé le '+String(d.getUTCDate()).padStart(2,'0')+'/'+String(d.getUTCMonth()+1).padStart(2,'0');}
function realSeries(r,t){const h=histVal(r,t);if(h!==undefined)return h;const ex=r.cv(rEx(r.id,r.raw,r.mt,r.i,t));if(r.m.bin){return t>=HNOW-1&&r.vals.length?(r.vals[0]>=.5?1:0):ex}
  if(!r.vals.length)return ex;const last=r.cv(r.vals.reduce((a,b)=>a+b,0)/r.vals.length),ex0=r.cv(rEx(r.id,r.raw,r.mt,r.i,HNOW));return last+(ex-ex0);}
function rVal(r){
  if(r.vals.length){const raw=r.vals.reduce((a,b)=>a+b,0)/r.vals.length;return {v:r.cv(raw),ex:false,all:r.vals.map(r.cv)}}
  if(S.rex)return {v:r.cv(rEx(r.id,r.raw,r.mt,r.i,null)),ex:true};
  return null;}
function rFmt(r,v){return r.m.bin?r.m.bin[v>=.5?1:0]:nf(v,r.m.d)+(r.m.u?' '+r.m.u:'');}
function rLook(r,x){const m=r.m,L={p:100,icon:/Battery|Hub|State/.test(r.raw)&&r.mt==='relative_percentage'?'batmed':/Fuel/.test(r.raw)?'fuel':/storage/.test(r.raw)?'doorc':/Engine Voltage|Generator battery|Bow Thruster/.test(r.raw)?'batmed':m.i,liq:null,lc:null,mark:null};if(!x)return L;const v=x.v;
  if(m.bin){const on=v>=.5;if(r.mt==='boolean_open')L.icon=on?'dooro':'doorc';if(r.mt==='boolean_connected')L.icon=on?'plug':'unplug';if(r.mt==='boolean_activated')L.icon=on?(/Bilge|Water/.test(r.raw)?'waves':'flame'):'shield';return L}
  if(r.mt==='relative_percentage'||r.mt==='relative_humidity'){if(/Black|Grey|Fresh|Fuel/i.test(r.raw)){L.liq=Math.round(v);L.lc=/Black|Grey/.test(r.raw)?LIQ.noires:/Fuel/.test(r.raw)?LIQ.carb:LIQ.eau}else L.p=Math.round(Math.max(0,Math.min(100,v)));if(/Battery|Hub|State/.test(r.raw))L.icon=v>66?'batfull':v>33?'batmed':'batlow';}
  else if(r.mt==='voltage_volts'){const z=v>18?(v-23)/(28.8-23):(v-11.6)/(14.4-11.6);L.p=Math.round(Math.max(0,Math.min(100,z*100)));}
  else if(r.mt==='temperature_celsius'||r.mt==='temperature_kelvin')L.p=Math.round(Math.max(0,Math.min(100,(v+5)/(/moteur|groupe/.test(r.n)?110:40)*100)));
  else if(r.mt==='power_dbm')L.p=v===0?0:Math.round(Math.max(0,Math.min(100,(v+100)/70*100)));
  else if(r.mt==='rssi_lookup')L.p=Math.min(100,v/31*100);
  else if(r.mt==='gps_integer')L.p=Math.min(100,v/30*100);
  else if(r.mt==='angular_velocity_rpm')L.p=Math.min(100,v/4000*100);
  else if(r.mt==='pressure_mbar')L.mark=Math.max(0,Math.min(1,(v-980)/60));
  else if(r.mt==='angle_radians')L.mark=v/360;
  return L;}
function rRow(r,on){const x=rVal(r),[st,why]=x?(x.ex?['ok','Valeur d’exemple']:rState(r,r.vals.length>1&&/Battery status/.test(r.raw)?Math.min(...r.vals):x.v)):['none','Pas de valeur reçue'];
  const val=x?(r.ids.length>1&&!x.ex&&x.all.length>1?x.all.map(v=>rFmt(r,v)).join(' · '):rFmt(r,x.v)):'—';
  const L=rLook(r,x),sz=38;r.st=st;r.why=why;r.val=val;
  return `<button class="zrow ${on?'on':''} ${x?'':'rnone'}" data-csen="${r.key}" data-cfam="${r.fam}" aria-pressed="${on}">
      <svg class="sdot" width="${sz}" height="${sz}" style="width:${sz}px;height:${sz}px" viewBox="${-sz/2} ${-sz/2} ${sz} ${sz}" aria-hidden="true">${dotG(L,st,sz/2-2.5)}</svg>
      <span class="zt"><b>${esc(r.n)}</b><span class="muted" title="${esc(r.raw)}">${esc(why)}${lastSeenTxt(r)} · ${esc(r.raw)}${r.ids.length>1?` · ${r.ids.length} capteurs`:''}</span></span>
      <span class="zv"><b>${esc(val)}</b><span class="zst"><i style="background:${x&&x.ex?'var(--ink-3)':STC[st]}"></i>${x&&x.ex?'Exemple':STL[st]}</span></span>
    </button>`}
function realDetail(id){
  const rows=realRows(id),R=REALS[id];
  rows.forEach(r=>rRow(r,false));
  const fams=CFAM.map(f=>({...f,rs:rows.filter(r=>r.fam===f.id)})).filter(f=>f.rs.length);
  const nb=R.raw.length,nv=R.raw.filter(r=>r[3]!=null).length;
  const bad=rows.filter(r=>r.st==='crit'||r.st==='warn').sort((p,q)=>RANK[p.st]-RANK[q.st]);
  const famHTML=fams.map(f=>{const act=S.ex.grp===f.id,nbad=f.rs.filter(r=>r.st==='warn'||r.st==='crit').length,worst=f.rs.some(r=>r.st==='crit')?'crit':nbad?'warn':'ok',empty=f.rs.every(r=>!r.vals.length);
    return `<section class="blk cfam" id="fam-${f.id}"><div class="row"><div><h4 class="fh4">${esc(f.l)}${infoFamBtn(f.id)}</h4><div class="muted" style="font-size:12.5px">${f.rs.reduce((a,r)=>a+r.ids.length,0)} capteurs</div></div>${empty?'<span class="muted" style="font-size:12.5px">aucune valeur dans l’export</span>':worst==='ok'?'<span class="muted" style="font-size:12.5px">tout est normal</span>':stChip(worst)}</div>
      <div class="zlist cgrid">${f.rs.map(r=>rRow(r,act&&S.ex.show.includes(r.key))).join('')}</div>
      ${act&&S.ex.show.length?`<div id="explorer" class="cexp" data-boat="${id}">${explorerHTML(id)}</div>`:`<div class="muted chint">${RHIST[id]?'Touchez un capteur pour voir sa courbe, plusieurs pour les croiser.':'Touchez un capteur pour voir sa courbe (exemple en attendant l’historique), plusieurs pour les croiser.'}</div>`}
    </section>`}).join('');
  const P=R.period,frD2=x=>x.split('-').reverse().slice(0,2).join('/');
  const note=P?`<div class="rnote">${ic('info',18)}<div><b>Valeurs et courbes réelles</b> : un relevé par jour du ${frD2(P.from)} au ${frD2(P.detailedFrom)}, puis un par heure jusqu’au ${frD2(P.to)}. Les courbes vont jusqu’au dernier relevé, le ${lblT(nowOf(id))} ; « relevé le » signale une valeur plus ancienne que la dernière remontée du boîtier.${nv<nb?`
      <label class="rtog"><input type="checkbox" data-rex ${S.rex?'checked':''}> Afficher des valeurs d’exemple pour voir le rendu</label>`:''}</div></div>`
    :nv<nb?`<div class="rnote">${ic('info',18)}<div><b>Liste réelle des capteurs, ${nv} valeur${nv>1?'s':''} sur ${nb}.</b> Les capteurs sans dernière valeur affichent « Pas de valeur » ; les courbes sont des exemples en attendant l’historique.
      <label class="rtog"><input type="checkbox" data-rex ${S.rex?'checked':''}> Afficher des valeurs d’exemple pour voir le rendu</label></div></div>`
    :`<div class="rnote">${ic('info',18)}<div><b>Toutes les valeurs sont réelles</b> (dernière valeur connue de chaque capteur). Les courbes sont des exemples qui finissent sur la vraie valeur, en attendant l’historique.</div></div>`;
  const brief=`<section class="blk cbrief">
    ${bad.length?`<div class="zlist cbad">${bad.map(r=>rRow(r,false)).join('')}</div>${contactActs(id)}`:''}
    ${note}
  </section>`;
  const jr=`<section class="blk"><h4>Journal de bord</h4><div class="muted" style="font-size:13.5px;margin-top:10px">Pas d’événement dans l’export. Il se remplira avec l’historique des alertes et des sorties.</div></section>`;
  return `<div class="ctop"><div class="cleft">${berthBanner(id)}${brief}</div>${jr}</div>${famHTML}`;
}
function realBoatPage(id){const b=REALS[id];
  return `<div class="top ctophd"><button class="btn btn-ghost btn-icon" data-capback aria-label="Retour à la grille du parc" title="Retour à la grille du parc">${ic('back',18)}</button>
    <div class="h1">${esc(b.name)}</div><span class="muted chd" title="${esc(b.owner)}">${esc(b.owner.length>60?b.owner.slice(0,40)+'…':b.owner)}</span>
    <a class="btn btn-out" href="#bateaux" data-go-boat="${id}" style="margin-left:auto">${ic('boat',16)} Voir la fiche bateau</a>${roleTabs()}</div>
  <div class="wrap cwrap">${realDetail(id)}</div>`;}
document.addEventListener('change',e=>{if(e.target.matches('[data-rex]')){S.rex=e.target.checked;render();}});

/* Bateaux réels : aussi dans « Mes bateaux », avec une fiche */
function realBad(id){const rows=realRows(id);rows.forEach(r=>rRow(r,false));return rows.filter(r=>r.st==='crit'||r.st==='warn').sort((p,q)=>RANK[p.st]-RANK[q.st]);}
Object.values(REALS).forEach(R=>{const ex=S.boats.find(b=>b.id===R.id);if(ex)ex.name=R.name;else S.boats.push({id:R.id,name:R.name,owner:'Propriétaire non fourni',status:'Vendu',brand:'R',hin:'—',order:'—',real:true});});
S.nread={};S.mapz=1;
document.addEventListener('click',e=>{
  const z=e.target.closest('[data-mapz]');if(z){const d=+z.dataset.mapz;S.mapz=d===0?1:Math.max(1,Math.min(3,(S.mapz||1)+d*.5));render();return;}
  const na=e.target.closest('[data-nread]');if(na){const id=na.dataset.nread;for(let i=0;i<20;i++)S.nread[id+'|'+i]=true;render();toast('Notifications marquées comme lues');return;}
  const n1=e.target.closest('[data-nread1]');if(n1){S.nread[n1.dataset.nread1]=true;render();return;}
});

/* ======================= Bateaux : même mise en page que Seanapps Pro, optimisée pour une grande flotte ======================= */
S.fx={hist:false,docs:false};
const PER=10;
/* ---------- Liste des bateaux : tableau Nom / Client / Statut / notifications ---------- */
const BST={'Vendu':['Vendu','bs-sold'],'Livré':['Vendu','bs-sold'],'Mise en service':['À livrer','bs-hand'],'En stock':['En stock','bs-inv'],'En livraison':['En livraison','bs-ship']};
const bStat=b=>{const x=BST[b.status]||[b.status,'bs-inv'];return `<span class="bstat ${x[1]}">${x[0]}</span>`};
const bNum=b=>'#'+String(b.order||b.hin||b.id).replace(/\D/g,'').slice(-3).padStart(3,'0');
const bMark=b=>`<span class="bmark" aria-hidden="true">${esc(b.brand||b.name[0])}</span>`;
function boatNotifs(b){
  const out=[],R=typeof REALS!=='undefined'?REALS[b.id]:null,v=V[b.id],sub=`${b.name}${b.model?' – '+b.model:''} ${bNum(b)}`;
  if(R)realBad(b.id).forEach(r=>out.push({lvl:r.st,t:r.n,val:r.val,sub,txt:r.why,ago:'dernière valeur'}));
  else if(v)devicesOf(b.id).filter(d=>d.s[0]!=='ok').sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]]).forEach(d=>out.push({lvl:d.s[0],t:d.n,val:d.main(v),sub,txt:d.s[1],ago:(v.since||{})[d.k]||'récemment',k:d.k,ret:typeof atSea==='function'&&atSea(b.id)&&!URG.has(d.k)}));
  const insps=INSP[b.id]||[];insps.filter(x=>x.st==='late'&&!(b.id==='b3'&&S.tasks.find(t=>t.id==='t1').done)).forEach(x=>out.unshift({lvl:'crit',t:'Inspection en retard',val:x.t,sub,txt:`Prévue avant le ${x.due}`,ago:x.due,insp:true}));
  if(b.steps&&b.status==='Mise en service'){const cur=b.steps.findIndex(s=>!s);if(cur>=0)out.push({lvl:'info',t:`Mise en service · étape ${cur+1} sur 5`,val:STEPS[cur].t,sub,txt:STEPS[cur].d,ago:'en cours',step:cur});}
  return out;
}
function notifCard(n,i,bid,full){const rd=S.nread[bid+'|'+i];return `<div class="bnotif l-${n.lvl} ${rd?'read':''}"><div class="bn-h"><b>${esc(n.t)}${n.val?` <span>(${esc(n.val)})</span>`:''}</b><span class="muted">${esc(n.ago)}</span><span class="bn-i">${ic(n.lvl==='info'?'clock':'alert',16)}</span></div>
  <div class="bn-s">${esc(n.sub)}</div>${n.ret?`<div class="bn-ret">${retChip()}</div>`:''}<div class="bn-f"><span class="bn-t">${esc(n.txt)}</span><span class="bn-a"><button class="btn btn-ghost btn-sm btn-icon" data-nread1="${bid}|${i}" title="Marquer comme lu" aria-label="Marquer comme lu">${ic('eye',16)}</button><button class="btn btn-ghost btn-sm btn-icon" data-narch title="Archiver" aria-label="Archiver">${ic('clip',16)}</button>${full?`<button class="btn btn-ghost btn-sm btn-icon" data-nedit title="Ajouter une note" aria-label="Ajouter une note">${ic('edit',16)}</button>`:''}</span></div>${full&&!n.insp&&(n.lvl==='crit'||n.lvl==='warn')?contactActs(bid,n.k||''):''}</div>`;}
function boatRowsHTML(){
  const L=boatList(),pages=Math.max(1,Math.ceil(L.length/PER));
  if(S.bpage>=pages)S.bpage=pages-1;
  const shown=L.slice(S.bpage*PER,S.bpage*PER+PER);
  if(!L.length)return `<div class="muted" style="padding:16px 6px">Aucun bateau ne correspond. Effacez la recherche ou choisissez « Tous ».</div>`;
  const rows=shown.map(x=>{const n=boatNotifs(x).filter(z=>z.lvl!=='info').length;
    return `<button class="boat brow3 ${x.id===S.sel&&S.bpan?'on':''}" data-bsel="${x.id}">
      <span class="bc-n">${bMark(x)}<b>${esc(x.name)}</b>${x.model?`<span class="bm">${esc(x.model)}</span>`:''}<span class="bnum">${bNum(x)}</span></span>
      <span class="bc-c">${x.owner&&x.owner!=='—'?esc(x.owner):'-'}${gpsTag(x.id)}</span>
      <span class="bc-s">${bStat(x)}</span>
      <span class="bc-a">${n?`<span class="scount">${n}</span>`:''}</span>
    </button>`}).join('');
  const win=[];for(let i=Math.max(0,S.bpage-2);i<Math.min(pages,S.bpage+3);i++)win.push(i);
  const pager=`<nav class="pager" aria-label="Pages"><button data-bpage="${S.bpage-1}" ${S.bpage===0?'disabled':''} aria-label="Page précédente">${ic('back',18)}</button>${win.map(i=>`<button data-bpage="${i}" class="${i===S.bpage?'on':''}" aria-current="${i===S.bpage?'page':'false'}">${i+1}</button>`).join('')}<button data-bpage="${S.bpage+1}" ${S.bpage>=pages-1?'disabled':''} aria-label="Page suivante">${ic('chev',18)}</button></nav>
    <div class="muted lcnt">${S.bpage*PER+1}–${Math.min(L.length,S.bpage*PER+PER)} sur ${L.length} bateaux</div>`;
  return `<div class="bthead"><span>Nom du bateau</span><span>Client</span><span>Statut</span><span></span></div><div class="boats-in">${rows}</div>${pager}`;
}

S.listOpen=true;S.fsec={};S.bpan=false;S.btab='info';S.loc={b3:true};
const INSP={b3:[{t:'Contrôle à 1 an',due:'27/08/2026',st:'late'}],b7:[{t:'Contrôle après 1ère saison',due:'01/12/2026',st:'todo'}],b6:[{t:'Contrôle après 1ère saison',due:'06/12/2026',st:'todo'}]};
function bCTA(b){const has=!!V[b.id]||(typeof REALS!=='undefined'&&REALS[b.id]);
  if(b.status==='Mise en service')return `<button class="btn btn-pri" data-go-boat="${b.id}">Continuer la mise en service</button>`;
  if(b.status==='En stock')return `<a class="btn btn-pri" href="#stock">Déclarer la mise en service</a>`;
  return has?`<a class="btn btn-pri" href="#capteurs" data-capboat="${b.id}">Voir les capteurs</a>`:`<button class="btn btn-pri" data-go-boat="${b.id}">Scanner le boîtier</button>`;}
function boatPanel(b){
  const N=boatNotifs(b),hist=b.status==='Vendu'?['Contrôle après 1ère saison','12 septembre 2026','Atelier Seanapps']:b.status==='En stock'?['Réception en stock','30 octobre 2026','RC Marine Saint-Gilles-Croix-de-Vie']:['Réception du bateau','2 novembre 2026','RC Marine Saint-Gilles-Croix-de-Vie'];
  return `<aside class="bpanel" aria-label="Aperçu de ${esc(b.name)}">
    <div class="bp-h">${bMark(b)}<b>${esc(b.name)}${b.model?' – '+esc(b.model):''}</b>${bStat(b)}<button class="btn btn-ghost btn-sm btn-icon" data-bpclose title="Fermer l’aperçu" aria-label="Fermer l’aperçu">${ic('x',16)}</button></div>
    <div class="bp-b">
      <div class="bp-meta"><span>HIN : <b>${esc(b.hin||'—')}</b>${b.hin&&b.hin!=='—'?`<button class="btn btn-ghost btn-sm btn-icon" data-copy="${esc(b.hin)}" title="Copier le numéro de coque" aria-label="Copier le numéro de coque">${ic('copy',16)}</button>`:''}</span><span>N° de commande : <b>${esc(b.order||'—')}</b></span></div>
      <div class="bp-l">Notifications :</div>${N.length?N.slice(0,2).map((n,i)=>notifCard(n,i,b.id)).join('')+(N.length>2?`<div class="muted" style="font-size:12.5px">+ ${N.length-2} autre${N.length>3?'s':''} dans la fiche</div>`:''):'<div class="fempty">(Aucune)</div>'}
      <div class="bp-l">Dernière mise à jour :</div><div class="bp-card"><div class="bp-r"><b>${hist[0]}</b><span class="muted">${hist[1]}</span></div><div class="muted">${hist[2]}</div></div>
      <div class="bp-l">Dernier document :</div><div class="bp-card bp-doc"><span class="bp-di">${ic('clip',22)}</span><div style="flex:1;min-width:0"><b>Bon de livraison</b><div class="muted" style="font-size:12.5px">12/04/2026</div></div><button class="btn btn-ghost btn-sm btn-icon" data-bdl title="Télécharger le document" aria-label="Télécharger le document">${ic('share',16)}</button></div>
    </div>
    <div class="bp-f"><button class="btn btn-out" data-go-boat="${b.id}">Voir la fiche</button>${bCTA(b)}</div>
  </aside>`;
}
function vBateaux(){
  const b=sel(),nf_=BF.find(f=>f.id===S.bf);
  if(!S.listOpen&&!b)S.listOpen=true;
  if(!S.listOpen)return `<div class="fiche fiche3">${fiche(b)}</div>`;
  const pan=S.bpan&&b;
  return `<div class="bwrap ${pan?'withpan':''}"><div class="listcol blist3"><div class="lh">
        <div class="blhead"><span class="blt">Mes bateaux <span class="muted">${S.boats.length}</span></span>${S.bq?`<span class="chip c-grey">« ${esc(S.bq)} » <button class="btn btn-ghost btn-xs btn-icon" data-bclear title="Effacer la recherche" aria-label="Effacer la recherche">${ic('x',12,2)}</button></span>`:''}
          <span style="margin-left:auto;display:flex;gap:8px"><button class="btn btn-ghost btn-icon ${S.bfOpen||S.bf!=='all'?'on':''}" data-bfopen aria-expanded="${S.bfOpen}" title="Filtrer et trier" aria-label="Filtrer et trier">${ic('filter',18)}</button><button class="btn btn-pri btn-icon" data-badd title="Ajouter un bateau" aria-label="Ajouter un bateau">${ic('boat',18)}</button></span></div>
        ${S.bfOpen?`<div class="fpanel"><div class="fchips" id="bfil" role="group" aria-label="Filtrer">${bfChips()}</div>
          <label class="muted" style="display:flex;gap:8px;align-items:center;font-size:13px">Trier par <select id="bsort" class="bsel"><option value="grav" ${S.bsort==='grav'?'selected':''}>Les plus urgents</option><option value="nom" ${S.bsort==='nom'?'selected':''}>Nom A → Z</option><option value="rev" ${S.bsort==='rev'?'selected':''}>Révision la plus proche</option></select></label></div>`
          :(S.bf!=='all'?`<div class="muted" style="font-size:12.5px">Filtre : <b>${nf_.l}</b> · <button class="btn btn-ghost btn-xs" data-bf="all">Effacer</button></div>`:'')}
      </div><div class="boats" id="blist">${boatRowsHTML()}</div></div>
    ${pan?boatPanel(b):''}</div>`;
}

function fsec(k,title,summary,body,warn){
  return `<section class="fcard ${warn?'warn':''}"><div class="fcard-h"><b>${title}</b><span class="fsum ${warn?'warn':''}">${summary}</span></div><div class="fcard-b">${body}</div></section>`;}
function fiche(b){
  const steps=b.steps,n=steps?steps.filter(Boolean).length:0,cur=steps?steps.findIndex(s=>!s):-1;
  const R=typeof REALS!=='undefined'?REALS[b.id]:null,v=V[b.id],has=!!v||!!R||b.id==='b1';
  const N=boatNotifs(b),unread=N.filter((x,i)=>!S.nread[b.id+'|'+i]).length;
  const tab=S.btab||'info',insOK=!!v||!!R;
  const loc=!!S.loc[b.id];
  const hist=R?[]:b.status==='Vendu'?[['12/09/2026','Contrôle après 1ère saison'],['03/05/2026','Livraison au client'],['28/04/2026','Mise en service']]:[['02/11/2026','Réception du bateau']];
  const docs=['Bon de livraison.pdf','Facture.pdf','Manuel du propriétaire.pdf'];
  const nSens=R?R.raw.length:v?devicesOf(b.id).length:0;
  const field=(lbl,val,acts)=>`<div class="bfield"><span class="bf-l">${lbl}</span><span class="bf-v">${val}</span>${acts||''}</div>`;
  const edit=t=>`<button class="btn btn-ghost btn-sm btn-icon" data-bedit title="Modifier ${t}" aria-label="Modifier ${t}">${ic('edit',16)}</button>`;
  const card=(title,act,body,cls='')=>`<section class="fcard ${cls}"><div class="fcard-hd"><b>${title}</b>${act||''}</div>${body}</section>`;
  const fold=(k,title,body)=>`<section class="fcard fold-c"><button class="fcard-hd fold-h" data-fx="${k}" aria-expanded="${!!S.fx[k]}"><b>${title}</b><span class="xch ${S.fx[k]?'open':''}">${ic('chev',18)}</span></button>${S.fx[k]?body:''}</section>`;
  const head=`<div class="fhead3"><div class="fh3-t">${bMark(b)}<h2>${esc(b.name)} <span class="bnum">${bNum(b)}</span></h2><button class="btn btn-ghost btn-icon" data-blist title="Fermer la fiche" aria-label="Fermer la fiche" style="margin-left:auto">${ic('x',18)}</button></div>${idStrip(b)}${V[b.id]&&(LAB('carnet')||LAB('chat'))?`<div class="fh3-lab">${labBtns(b.id)}</div>`:''}
    <div class="ftabs3" role="tablist"><button role="tab" class="ft3 ${tab==='info'?'on':''}" data-btab="info" aria-selected="${tab==='info'}">Information${unread?`<span class="ft3-n">${unread}</span>`:''}</button><button role="tab" class="ft3 ${tab==='acts'?'on':''}" data-btab="acts" aria-selected="${tab==='acts'}">Activités</button><button role="tab" class="ft3 ${tab==='insight'?'on':''}" data-btab="insight" aria-selected="${tab==='insight'}" ${insOK?'':'disabled title="Pas de boîtier actif : pas de données à afficher"'}>Insight</button></div></div>`;
  if(tab==='acts'){const acts=(v?journal(b).map(e=>[e[0],e[1]]):[]).concat(hist.map(h=>[h[0],h[1]]));
    return head+`<div class="fcols"><div class="fcol" style="grid-column:1/-1">${card('Activités','',acts.length?acts.map(x=>`<div class="act"><span class="b" style="background:var(--blue)"></span><span style="flex:1">${esc(x[1])}</span><span class="muted">${esc(x[0])}</span></div>`).join(''):'<div class="fempty">Aucune activité enregistrée.</div>')}</div></div>`;}
  if(tab==='insight'&&insOK){
    let caps=[];
    if(R){caps=realRows(b.id).filter(r=>r.vals.length).sort((p,q)=>RANK[p.st]-RANK[q.st]).slice(0,6).map(r=>{const x=rVal(r);return {dot:`<svg class="sdot" width="30" height="30" style="width:30px;height:30px" viewBox="-15 -15 30 30" aria-hidden="true">${dotG(rLook(r,x),r.st,12.5)}</svg>`,n:r.n,val:r.val}})}
    else caps=devicesOf(b.id).sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]]).slice(0,6).map(d=>({dot:sDot(d.k,v,d.s[0],30),n:d.n,val:d.main(v)}));
    const map=v?`<div class="fmap" style="--z:${S.mapz||1}"><svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-label="Position du bateau"><g style="transform:scale(var(--z));transform-origin:200px 110px"><rect width="400" height="220" fill="#eef1e6"/><path d="M-10,150 C60,120 120,160 190,130 C260,100 320,140 410,110 L410,150 C320,180 260,140 190,170 C120,200 60,160 -10,190Z" fill="#a9d3ee"/><path d="M0,60 L400,90 M60,0 L110,220 M250,0 L230,220 M0,200 L400,30" stroke="#f6d48a" stroke-width="5" fill="none"/><path d="M0,100 L400,70 M160,0 L180,220 M320,0 L340,220" stroke="#fff" stroke-width="3" fill="none"/><circle cx="${160+(seedOf(b.id)%80)}" cy="${130+(seedOf(b.id)%30)}" r="7" fill="var(--blue)" stroke="#fff" stroke-width="3"/></g></svg><div class="fmap-z"><button data-mapz="1" aria-label="Zoomer" title="Zoomer">+</button><button data-mapz="-1" aria-label="Dézoomer" title="Dézoomer">−</button></div></div><div class="frow"><span class="muted">Dernière mise à jour : ${esc(v.lastSeen)}</span><button class="btn btn-out btn-sm btn-icon" title="Centrer sur le bateau" aria-label="Centrer sur le bateau" data-mapz="0">${ic('target',18)}</button></div>`:'<div class="fempty">Position non fournie dans l’export de la base.</div>';
    return head+`<div class="fcols"><div class="fcol">${card('Localisation','',miniMap(b.id))}</div><div class="fcol">${card('Capteurs principaux',`<a class="btn btn-out btn-sm" href="#capteurs" data-capboat="${b.id}">Voir les capteurs ${ic('chev',14)}</a>`,`<div class="fcaps">${caps.map(c=>`<div class="fcap">${c.dot}<span>${esc(c.n)}</span><b>${esc(c.val)}</b></div>`).join('')}</div>`)}</div></div>`;
  }
  const aboFleet=has&&!R?(loc?['Actif','Le bateau est loué via Fleet.','c-green']:['Disponible','Activez la gestion locative pour en profiter.','c-grey']):['Indisponible',has?'Le bateau doit être en gestion locative pour avoir un abonnement Fleet.':'Ce bateau n’est pas équipé d’un boîtier Seanapps.','c-red'];
  const aboIns=['Indisponible',has?'Le propriétaire n’a pas donné son accord pour partager ses données.':'Ce bateau n’est pas équipé d’un boîtier Seanapps.','c-red'];
  const chipX=a=>`<span class="chip ${a[2]}">${a[2]==='c-red'?ic('x',12,2):''} ${a[0]}</span>`;
  const mes=b.steps&&b.status==='Mise en service'&&cur>=0?card(`Mise en service <span class="muted" style="font-weight:400;font-size:13px">étape ${cur+1} sur 5</span>`,'',`<div class="ti-d"><b>${STEPS[cur].t}</b> · ${STEPS[cur].d}</div><div class="ti-prog"><div class="prog"><i style="width:${n*20}%"></i></div><span class="muted">${n} / 5</span></div>
      ${S.fsec.steps?`<div class="tsteps">${STEPS.map((x,i)=>`<div class="step ${steps[i]?'ok':i===cur?'cur':''}"><span class="n">${steps[i]?ic('check',14,3):i+1}</span><div class="sb"><b>${x.t}</b></div></div>`).join('')}</div>`:''}
      <div class="ti-a"><button class="btn btn-ghost btn-sm" data-fsec="steps">${S.fsec.steps?'Masquer les étapes':'Voir les 5 étapes'}</button>${STEPS[cur].btn&&cur!==4?`<button class="btn btn-out btn-sm" data-step="${cur}">${STEPS[cur].btn}</button>`:cur===4?`<button class="btn btn-pri btn-sm" id="mes">Préparer la mise en service</button>`:''}</div>`):'';
  let left=card('Où est le bateau','',miniMap(b.id))+contactsCard(b)+card('Informations du bateau','',
      field('Concession','Seanapps team',edit('la concession'))+
      field('Propriétaire',b.owner&&b.owner!=='—'?esc(b.owner):'-',edit('le propriétaire')+`<button class="btn btn-ghost btn-sm btn-icon" data-bconv="${b.id}" title="Écrire au propriétaire" aria-label="Écrire au propriétaire">${ic('msg',16)}</button>`)+
      field('Statut',bStat(b),edit('le statut'))+
      field('Nom et modèle',`${esc(b.name)}${b.model?' – '+esc(b.model):''} ${bNum(b)}`,edit('le nom'))+
      field('HIN / WIN',esc(b.hin||'—'))+field('N° de commande',esc(b.order||'—')),'binfo')
    +mes
    +card('Gestion locative',`<span class="toggle" role="switch" tabindex="0" data-loctog="${b.id}" aria-checked="${loc}" aria-label="Gestion locative"></span>`,`<div class="muted">${loc?'Ce bateau est disponible depuis Fleet.':'Activez la gestion locative pour gérer ce bateau depuis Fleet.'}</div>`)
    +card('Équipements Seanapps',`<button class="btn btn-out btn-sm" data-step="3">Voir tout ${ic('chev',14)}</button>`,
      has?field('Unité principale',R?'Boîtier Seanapps':'n°3426100474',R?'':edit('l’unité principale'))+field('Capteurs supplémentaires','x '+nSens,`<button class="btn btn-ghost btn-sm btn-icon" data-badds title="Ajouter un capteur" aria-label="Ajouter un capteur">${ic('target',16)}</button>`)
         :`<button class="btn btn-pri fwide">${ic('target',18)} Scanner le boîtier principal</button><button class="btn btn-out fwide">Découvrir les packs retrofit</button>`);
  left+=guideCard(b)+kitCard(b,'fcard');
  const right=card(`${unread?`<span class="scount">${unread}</span>`:''}Notifications`,N.length?`<button class="btn btn-out btn-sm" data-nread="${b.id}">Voir tout ${ic('chev',14)}</button>`:'',N.length?`<div class="fnotifs">${N.map((x,i)=>notifCard(x,i,b.id,true)).join('')}</div>`:'<div class="fempty">(Aucune)</div>')
    +card('Abonnement propriétaire',`<span class="chip c-grey">${ic('x',12,2)} Sans licence</span>`,'','fc-1')
    +card('Insight plan',chipX(aboIns),`<div class="muted">${aboIns[1]}</div>`)
    +card('Fleet plan',chipX(aboFleet),`<div class="muted">${aboFleet[1]}</div>`)
    +fold('hist','Historique',hist.length?hist.map(h=>`<div class="act"><span class="b" style="background:var(--blue)"></span><span style="flex:1">${h[1]}</span><span class="muted">${h[0]}</span></div>`).join(''):'<div class="fempty">Aucun événement.</div>')
    +fold('docs','Documents',docs.map(d=>`<div class="act"><span class="b" style="background:var(--ink-3)"></span><span style="flex:1">${d}</span><button class="btn btn-ghost btn-sm btn-icon" data-bdl title="Télécharger ${d}" aria-label="Télécharger ${d}">${ic('share',16)}</button></div>`).join(''));
  return head+`<div class="fcols"><div class="fcol">${left}</div><div class="fcol">${right}</div></div>`;
}


/* ======================= Capteurs : la grille du parc, ou un bateau en plan ======================= */
function vCapteurs(){
  if(S.capBoat&&typeof REALS!=='undefined'&&REALS[S.capBoat])return realBoatPage(S.capBoat);
  if(S.capBoat&&V[S.capBoat])return capBoatPage(boat(S.capBoat));
  S.capBoat=null;return vCapteursGrid();
}
function capBoatPage(b){
  const v=V[b.id];
  return `<div class="top ctophd"><button class="btn btn-ghost btn-icon" data-capback aria-label="Retour à la grille du parc" title="Retour à la grille du parc">${ic('back',18)}</button>
    <div class="h1">${esc(b.name)}</div>${stChip(boatState(b.id))}<span class="muted chd">${esc(b.owner)}${b.model?` · ${esc(b.model)}`:''}</span>
    <a class="btn btn-out" href="#bateaux" data-go-boat="${b.id}" style="margin-left:auto">${ic('boat',16)} Voir la fiche bateau</a>${roleTabs()}</div>
  <div class="wrap cwrap">${capDetail(b)}</div>`;
}

document.addEventListener('click',e=>{
  const r=e.target.closest('[data-bsel]');if(r){S.sel=r.dataset.bsel;S.bpan=true;render();return;}
  if(e.target.closest('[data-bpclose]')){S.bpan=false;render();return;}
  const t=e.target.closest('[data-btab]');if(t){if(t.disabled)return;S.btab=t.dataset.btab;render();return;}
  const c=e.target.closest('[data-bconv]');if(c){goConv(boat(c.dataset.bconv));return;}
  if(e.target.closest('[data-bedit]')){toast('Modification : à brancher sur l’app');return;}
  if(e.target.closest('[data-badd]')){toast('Ajouter un bateau : à brancher sur l’app');return;}
  if(e.target.closest('[data-badds]')){toast('Ajouter un capteur : à brancher sur l’app');return;}
  if(e.target.closest('[data-bdl]')){toast('Téléchargement du document');return;}
  if(e.target.closest('[data-narch]')){toast('Notification archivée');return;}
  if(e.target.closest('[data-nedit]')){toast('Ajouter une note : à brancher sur l’app');return;}
});

/* ======================= Recherche universelle ======================= */
const norm=s=>Array.from(String(s)).map(c=>c.normalize('NFD')[0]||c).join('').toLowerCase();
const SUGG={
  directeur:['Alertes','Batterie','Prise de quai','Princess 2','Statut concession','Ventes'],
  commercial:['Batterie usée','Porte','Eau dans la cale','Antivol','Humidité','Catalogue'],
  technicien:['Bilge','GSM','Prise de quai','Bluetooth','Kelvin','À vérifier'],
  atelier:['Heures moteur','Vidange','Huile','Carburant','Eaux noires','Groupe électrogène']
};
const GS={q:'',open:false,sel:0,items:[]};
function recent(){try{return JSON.parse(localStorage.getItem('sp-recent')||'[]')}catch(e){return[]}}
function pushRecent(q){q=q.trim();if(!q)return;try{const r=[q,...recent().filter(x=>norm(x)!==norm(q))].slice(0,5);localStorage.setItem('sp-recent',JSON.stringify(r))}catch(e){}}
function pages(){
  const P=[
    {l:'Tableau de bord',k:'accueil dashboard',go:()=>{location.hash='#dashboard'}},
    {l:'Capteurs',k:'sondes boitier valeurs',go:()=>{location.hash='#capteurs'}},
    {l:'Bateaux',k:'fiche bateau mise en service',go:()=>{location.hash='#bateaux'}},
    {l:'Messages',k:'clients repondre conversation',go:()=>{location.hash='#messages'}},
    {l:'Ma concession',k:'statut concession criteres trimestre',go:()=>{location.hash='#concession'}},
    {l:'Bilan du lundi',k:'email semaine resume',go:()=>{location.hash='#bilan'}},
    {l:'Déclaration de stock',k:'stock declarer regulariser',pri:15,go:()=>{location.hash='#stock'}},
    {l:'Notifications',k:'alertes notifications lu',go:()=>{location.hash='#notifications'}},
    {l:'Clients',k:'proprietaires clients fiche client',go:()=>{location.hash='#clients'}},
    {l:'Fleet',k:'location gestion locative',go:()=>{location.hash='#fleet'}},
    {l:'Historique du stock',k:'historique stock',go:()=>{location.hash='#historique'}},
    {l:'Stock partagé',k:'stock partage concessions',go:()=>{location.hash='#partage'}},
    {l:'Services',k:'catalogue services offres',go:()=>{location.hash='#services'}},
    {l:'Paramètres',k:'reglages compte',go:()=>{location.hash='#parametres'}},
    {l:'Guide des capteurs',k:'aide guide 169 capteurs info',go:()=>{location.hash==='#capteurs'?openInfo():(location.hash='#capteurs',setTimeout(()=>openInfo(),80))}},
    {l:'Arborescence avant / après',k:'arbre arborescence versions avant apres',go:()=>{setLayout('both')}}
  ];
  ROLES.filter(r=>S.user==='directeur'||r.id===S.user).forEach(r=>TABS[r.id]().forEach(t=>P.push({l:`${r.l} › ${t.l}`,k:`${r.l} ${t.s}`,go:()=>{S.role=r.id;try{localStorage.setItem('sp-role',r.id)}catch(e){}S.dtab[r.id]=t.id;location.hash==='#dashboard'?render():location.hash='#dashboard'}})));
  return P;
}
function score(q,...fields){let best=0;fields.forEach((f,i)=>{const n=norm(f);const w=i===0?3:i===1?2:1;if(n.startsWith(q))best=Math.max(best,10*w);else if(n.includes(' '+q))best=Math.max(best,6*w);else if(n.includes(q))best=Math.max(best,3*w)});return best}
function hl(text,q){
  const t=String(text),n=norm(t),i=q?n.indexOf(q):-1;
  return i<0?esc(t):esc(t.slice(0,i))+'<mark>'+esc(t.slice(i,i+q.length))+'</mark>'+esc(t.slice(i+q.length));
}
function openSensor(raw){S.q=raw;S.fam='';openInfo()}
function goList(){const done=()=>{const el=document.querySelector('[data-acc="liste"]');if(el)el.scrollIntoView({block:'start',behavior:'smooth'})};if(route()==='capteurs'){render();done()}else{location.hash='#capteurs';setTimeout(done,30)}}

/* ---------- Aller exactement à l'endroit demandé ---------- */
function goTo(h,prep,target){prep&&prep();if(route()===h)render();else location.hash='#'+h;
  setTimeout(()=>{const el=target&&target();if(el){el.scrollIntoView({block:'center',behavior:'smooth'});el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash');}},90);}
const fcardBy=lbl=>[...document.querySelectorAll('.fiche .fcard')].find(c=>{const b=c.querySelector('.fcard-hd b');return b&&norm(b.textContent).includes(norm(lbl))});
function goBoatSheet(id,sec){if(sec==='Inspections')sec='Notifications';if(sec==='Équipement')sec='Équipements';goTo('bateaux',()=>{S.sel=id;S.listOpen=false;S.ftab=null;S.btab=sec==='Localisation'?'insight':sec==='Activités'?'acts':'info';if(sec==='Historique')S.fx.hist=true;if(sec==='Documents')S.fx.docs=true;},()=>sec?fcardBy(sec):document.querySelector('.fiche .fhead3'));}
/* le bateau dans « Mes bateaux » : bonne page de la liste, ligne sélectionnée et mise en évidence */
function goBoatRow(id){goTo('bateaux',()=>{S.listOpen=true;S.bpan=true;S.bq='';S.bf='all';S.bfOpen=false;S.sel=id;const i=boatList().findIndex(b=>b.id===id);S.bpage=i<0?0:Math.floor(i/PER);},()=>document.querySelector(`.brow3[data-bsel="${id}"]`));}
function goBoatSensors(id){goTo('capteurs',()=>{S.capBoat=id;S.dev=null;},()=>document.querySelector('.cbrief'));}
function sensorTarget(k){const f=CFAM.find(f=>f.rows.includes(k));const xr=XROW.find(x=>x.k===k);return {fam:f&&f.id,x:(xr&&xr.x)||XOF[k]||k};}
function goBoatSensor(id,k){const t=sensorTarget(k);goTo('capteurs',()=>{S.capBoat=id;S.dev=null;if(t.fam){S.ex.grp=t.fam;S.ex.show=[t.x];S.ex.mode='cartes';S.ex.z=null;}},()=>document.querySelector(`#fam-${t.fam} [data-csen="${t.x}"]`)||document.getElementById('fam-'+t.fam));}
function goConv(b){let c=S.convs.find(x=>x.bid===b.id||x.boat===b.name);goTo('messages',()=>{if(!c){c={id:'n'+Date.now(),name:b.owner,boat:b.name,bid:b.id,last:'',ago:'',date:'',msgs:[]};S.convs.unshift(c);}S.conv=c.id;},()=>document.getElementById('reply'));}
/* mots qui désignent un capteur (français, nom du fichier, synonymes) */
const SYN={battS:['batterie de service','batterie service','batterie','soc','charge'],battM:['batterie moteur','demarrage'],quai:['prise de quai','quai','courant du port','shore'],sol:['solaire','panneau'],eh:['moteur','heures moteur','revision','vidange','huile'],carb:['carburant','gasoil','fuel','essence'],cale:['cale','bilge','voie d eau','eau dans la cale'],porte:['porte','intrusion','door'],mvt:['mouvement','presence','alarme'],fumee:['fumee','incendie','feu','smoke'],eau:['eau douce','fresh water'],noires:['eaux noires','toilettes','black water'],hum:['humidite','moisissure','humidity'],pres:['pression','barometre','meteo'],gsm:['reseau','gsm','signal','boitier','hors ligne'],tc:['temperature cabine','temperature'],hubB:['batterie du boitier'],sat:['gps','satellites','position gps']};
const SECW=[['inspection','Inspections'],['notification','Notifications'],['document','Documents'],['historique','Historique'],['activit','Activités'],['localisation','Localisation'],['position','Localisation'],['carte','Localisation'],['equipement','Équipement'],['diagnostic','Équipement'],['abonnement','Abonnement Fleet'],['locati','Gestion locative'],['fleet','Abonnement Fleet'],['insight','Abonnement Insight']];
function intent(qRaw){
  const q=' '+norm(qRaw).replace(/[’'`]/g,' ').replace(/\s+/g,' ').trim()+' ';
  // bateau : le nom (ou le propriétaire) le plus long contenu dans la recherche
  let bt=null,bl=0;S.boats.forEach(b=>[b.name,b.owner].forEach(n=>{const k=norm(n);if(k.length>=3&&q.includes(k)&&k.length>bl){bt=b;bl=k.length}}));
  if(!bt){const w=q.trim();const m=S.boats.filter(b=>norm(b.name).startsWith(w)||norm(b.owner).startsWith(w));if(w.length>=3&&(m.length===1||(m.length>1&&m.every(x=>x.owner===m[0].owner))))bt=m[0];}
  const rest=bt?q.replace(norm(bl===norm(bt.name).length?bt.name:bt.owner),' '):q;
  let dk=null,dl=0;for(const k in SYN)SYN[k].forEach(w=>{if(rest.includes(' '+w)&&w.length>dl){dk=k;dl=w.length}});
  const sec=(SECW.find(([w])=>rest.includes(w))||[])[1]||null;
  const wantMsg=/messag|conversation|ecrire|repondre|contacter/.test(rest),wantCap=/capteur|courbe|graph|donnee/.test(rest),wantSheet=/fiche|sheet/.test(rest);
  return {bt,dk,sec,wantMsg,wantCap,wantSheet};
}
function bestResults(qRaw,q){
  const I=intent(qRaw),out=[];const b=I.bt;if(!b)return out;
  const same=S.boats.filter(x=>x.owner===b.owner);
  if(same.length>1&&norm(qRaw).includes(norm(b.owner).split(' ')[0])&&!norm(qRaw).includes(norm(b.name))){
    same.forEach(x=>out.push({i:'boat',h:`<b>${esc(x.name)}</b> dans Mes bateaux`,sub:`${esc(x.owner)} · ${esc(x.status)}`,st:boatState(x.id),go:()=>goBoatRow(x.id)}));
    out.push({i:'msg',h:`Écrire à <b>${esc(b.owner)}</b>`,sub:`${same.length} bateaux`,go:()=>goConv(b)});return out;}
  const v=V[b.id];
  if(I.dk&&v&&v[I.dk]!==undefined){const d=DEV.find(x=>x.k===I.dk),st=d.st(v);out.push({i:'pulse',h:`${esc(b.name)} › <b>${esc(d.n)}</b> : ${esc(d.main(v))}`,sub:`Ouvrir la courbe dans ${esc(CFAM.find(f=>f.rows.includes(I.dk)).l)} · ${esc(st[1])}`,st:st[0],go:()=>goBoatSensor(b.id,I.dk)});}
  else if(I.dk&&v){const d=DEV.find(x=>x.k===I.dk);out.push({i:'pulse',h:`${esc(b.name)} n’a pas de capteur « ${esc(d.n.toLowerCase())} »`,sub:'Ouvrir ses capteurs',go:()=>goBoatSensors(b.id)});}
  if(I.wantMsg)out.push({i:'msg',h:`Écrire à <b>${esc(b.owner)}</b>`,sub:`Conversation · ${esc(b.name)}`,go:()=>goConv(b)});
  if(I.sec)out.push({i:'boat',h:`${esc(b.name)} › <b>${esc(I.sec)}</b>`,sub:'Ouvrir la fiche bateau à cette section',go:()=>goBoatSheet(b.id,I.sec)});
  if(I.wantCap&&(v||b.real))out.push({i:'pulse',h:`Capteurs de <b>${esc(b.name)}</b>`,sub:'Résumé, journal de bord et les 5 familles',go:()=>goBoatSensors(b.id)});
  // par défaut : la fiche, puis les capteurs, puis le message
  if(!out.length&&!I.wantSheet)out.push({i:'boat',h:`<b>${esc(b.name)}</b> dans Mes bateaux`,sub:`${esc(b.owner)} · ${esc(b.status)}`,st:boatState(b.id),go:()=>goBoatRow(b.id)});
  if(out.length===1||I.wantSheet)out.push({i:'boat',h:`Fiche de <b>${esc(b.name)}</b>`,sub:`${esc(b.owner)} · ${esc(b.status)}`,st:boatState(b.id),go:()=>goBoatSheet(b.id)});
  if(!I.wantCap&&!I.dk&&(v||b.real))out.push({i:'pulse',h:`Capteurs de <b>${esc(b.name)}</b>`,sub:'Résumé, journal de bord et les 5 familles',go:()=>goBoatSensors(b.id)});
  if(!I.wantMsg)out.push({i:'msg',h:`Écrire à <b>${esc(b.owner)}</b>`,sub:`Conversation · ${esc(b.name)}`,go:()=>goConv(b)});
  return out.slice(0,4);
}
function searchAll(qRaw){
  const q=norm(qRaw.trim());const G=[];if(!q)return G;
  const best=bestResults(qRaw,q);if(best.length)G.push({t:'Meilleur résultat',items:best});
  const pg=pages().map(p=>({p,s:score(q,p.l,p.k)+(score(q,p.l,p.k)?(p.pri||0):0)})).filter(x=>x.s).sort((a,b)=>b.s-a.s).slice(0,4);
  if(pg.length)G.push({t:'Écrans',items:pg.map(({p})=>({i:'grid',h:hl(p.l,q),sub:'Aller à l’écran',go:p.go}))});
  const bt=S.boats.map(b=>({b,s:score(q,b.name,b.owner)})).filter(x=>x.s).slice(0,4);
  if(bt.length)G.push({t:'Bateaux et clients',items:bt.map(({b})=>({i:'boat',h:hl(b.name,q),sub:`${hl(b.owner,q)} · ${b.status}`,st:boatState(b.id),go:()=>goBoatRow(b.id)}))});
  const al=alerts().map(a=>({a,s:score(q,a.d.n,a.b.name+' '+a.txt,a.d.raw.join(' '))})).filter(x=>x.s).slice(0,4);
  if(al.length)G.push({t:'Alertes en cours',items:al.map(({a})=>({i:'alert',h:`${esc(a.b.name)} · ${hl(a.d.n,q)} ${esc(a.val)}`,sub:esc(a.txt),st:a.sev,go:()=>goBoatSensor(a.b.id,a.d.k)}))});
  const dv=DEV.map(d=>({d,s:score(q,d.n,d.raw.join(' '),d.what)})).filter(x=>x.s).sort((a,b)=>b.s-a.s).slice(0,3);
  if(dv.length)G.push({t:'Comparer sur tout le parc',items:dv.map(({d})=>{const R=capRows(d),bad=R.filter(r=>r.s[0]!=='ok').length;return {i:'pulse',h:hl(d.n,q),sub:`${R.length} bateaux équipés${bad?` · ${bad} hors seuil`:''}`,go:()=>{S.dev=d.k;S.cf='all';S.clim=15;location.hash==='#capteurs'?render():location.hash='#capteurs'}}})});
  const sn=SENSORS.map(s=>({s,sc:score(q,s[3],s[0],s[4]+' '+FAM[s[2]].t+' '+mt(s[1])+' '+s[1])})).filter(x=>x.sc).sort((a,b)=>b.sc-a.sc);
  if(sn.length)G.push({t:`Capteurs de la liste · ${sn.length} sur ${SENSORS.length}`,items:sn.slice(0,6).map(({s})=>({i:'pulse',h:`${hl(s[3],q)} <span class="code">${hl(s[0],q)}</span>`,sub:`${esc(FAM[s[2]].t)} · ${esc(mt(s[1]))}`,go:()=>openSensor(s[0])})).concat(sn.length>6?[{i:'search',h:`<b>Voir les ${sn.length} capteurs pour « ${esc(qRaw.trim())} »</b>`,sub:'Ouvre le guide des capteurs, filtré',go:()=>{S.q=qRaw.trim();S.fam='';openInfo()}}]:[])});
  const sh=shop().map(x=>({x,s:score(q,x[0],x[3])})).filter(y=>y.s).slice(0,3);
  if(sh.length)G.push({t:'Catalogue Seanapps',items:sh.map(({x})=>({i:'euro',h:hl(x[0],q),sub:`${x[1]} · à proposer à ${withData().length-x[2]} bateaux`,go:()=>{S.role='commercial';S.dtab.commercial='cat';location.hash==='#dashboard'?render():location.hash='#dashboard'}}))});
  return G;
}
function chips(list,cls){return list.map(s=>`<button class="gchip ${cls||''}" data-gs="${esc(s)}">${cls==='rec'?ic('hist',14):ic('search',14)}${esc(s)}</button>`).join('')}
function renderResults(){
  const box=document.getElementById('gres');if(!box)return;
  if(!GS.open){box.hidden=true;return}
  const ro=roleOf(S.role),q=GS.q.trim();
  let html='';GS.items=[];
  const I0=q?intent(q):{};
  if(route()==='bateaux'&&!GS.global&&!(I0.bt&&(I0.dk||I0.sec||I0.wantMsg||I0.wantCap))){
    if(!q){box.hidden=true;return}
    const L=boatList(),n=L.length,top=L.slice(0,3);
    GS.items=top.map(b=>({close:true,go:()=>goBoatSheet(b.id)})).concat([{go:()=>{GS.global=true;GS.open=true;renderResults();document.getElementById('gq').focus()}}]);
    box.innerHTML=`<div class="gsec"><div class="gt">${n} bateau${n>1?'x':''} dans la liste pour « ${esc(q)} »</div>${top.map((b,i)=>`<button class="gitem ${i===GS.sel?'on':''}" data-gi="${i}"><span class="gi">${ic('boat',18)}</span><span class="gx"><span class="gh">Ouvrir la fiche de ${hl(b.name,norm(q))}</span><span class="gs">${hl(b.owner,norm(q))} · ${esc(b.status)}</span></span></button>`).join('')}
      <button class="gitem ${top.length===GS.sel?'on':''}" data-gi="${top.length}"><span class="gi">${ic('search',18)}</span><span class="gx"><span class="gh">Chercher « ${esc(q)} » partout</span><span class="gs">Capteurs, alertes, clients, écrans…</span></span></button></div>`;
    box.hidden=false;return;
  }
  if(!q){
    const rc=recent();
    html=`<div class="gsec"><div class="gt">Recherches conseillées pour le ${ro.l.toLowerCase()}</div><div class="gchips">${chips(SUGG[S.role])}</div></div>
      ${rc.length?`<div class="gsec"><div class="gt">Vos dernières recherches</div><div class="gchips">${chips(rc,'rec')}</div></div>`:''}
      <div class="gsec gtip">${ic('book',16)}<span>Dites où aller : « batterie Princess 2 », « inspections Test Boat », « écrire à Jane Doe », « documents Princess 1 ». Entrée vous y emmène. Marche aussi avec le nom du fichier : « Bilge », « SOC ».</span></div>`;
  }else{
    const G=searchAll(q);
    if(!G.length){
      html=`<div class="gsec"><div class="gempty">Aucun résultat pour « ${esc(q)} ».</div><div class="gt">Essayez plutôt</div><div class="gchips">${chips(SUGG[S.role])}</div></div>`;
    }else{
      let n=0;
      html=G.map(g=>`<div class="gsec"><div class="gt">${esc(g.t)}</div>${g.items.map(it=>{GS.items.push(it);const k=n++;return `<button class="gitem ${k===GS.sel?'on':''}" data-gi="${k}" role="option" aria-selected="${k===GS.sel}"><span class="gi">${ic(it.i,18)}</span><span class="gx"><span class="gh">${it.h}</span><span class="gs">${it.sub}</span></span>${it.st?`<span class="sdot is-${it.st}"></span>`:''}</button>`}).join('')}</div>`).join('');
    }
  }
  box.innerHTML=html;box.hidden=false;
  const on=box.querySelector('.gitem.on');if(on)on.scrollIntoView({block:'nearest'});
}
function choose(k){const it=GS.items[k];if(!it)return;if(route()==='bateaux'&&!GS.global&&!it.close&&GS.items.length&&it===GS.items[GS.items.length-1]&&!it.h){it.go();return;}pushRecent(GS.q);closeSearch();it.go();}
function closeSearch(){GS.open=false;renderResults();}
function gbar(){
  return `<div class="gbar"><div class="gwrap"><label class="gin" for="gq">${ic('search',20)}<input id="gq" type="search" placeholder="Rechercher un capteur, un bateau, un client, un écran…" autocomplete="off" aria-label="Rechercher partout" role="combobox" aria-expanded="false" aria-controls="gres"><kbd>/</kbd></label>
    <div class="gres" id="gres" role="listbox" hidden></div></div></div>`;
}
document.addEventListener('focusin',e=>{if(e.target.id==='gq'){GS.open=true;GS.sel=0;renderResults();e.target.setAttribute('aria-expanded','true')}});
document.addEventListener('input',e=>{if(e.target.id==='gq'){GS.q=e.target.value;GS.sel=0;GS.open=true;if(route()==='bateaux'&&!GS.global){S.bq=GS.q;S.bpage=0;updateBoats();}renderResults()}});
function syncSearchBar(){const q=document.getElementById('gq');if(!q)return;const onB=route()==='bateaux';GS.global=false;q.placeholder=onB?'Rechercher un bateau, un client, un HIN…':'Rechercher un capteur, un bateau, un client, un écran…';if(document.activeElement!==q)q.value=onB?S.bq:'';GS.q=q.value;}
document.addEventListener('keydown',e=>{
  const gq=document.getElementById('gq');
  if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();gq.focus();return}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();gq.focus();return}
  if(e.target!==gq)return;
  if(e.key==='ArrowDown'){e.preventDefault();GS.sel=Math.min(GS.items.length-1,GS.sel+1);renderResults()}
  else if(e.key==='ArrowUp'){e.preventDefault();GS.sel=Math.max(0,GS.sel-1);renderResults()}
  else if(e.key==='Enter'){e.preventDefault();if(GS.items.length)choose(GS.sel);gq.blur()}
  else if(e.key==='Escape'){closeSearch();gq.blur()}
});
document.addEventListener('pointerdown',e=>{
  const gi=e.target.closest('[data-gi]');if(gi){e.preventDefault();choose(+gi.dataset.gi);document.getElementById('gq').blur();return}
  const gc=e.target.closest('[data-gs]');if(gc){e.preventDefault();const gq=document.getElementById('gq');gq.value=gc.dataset.gs;GS.q=gq.value;GS.sel=0;renderResults();gq.focus();return}
  if(!e.target.closest('.gwrap'))closeSearch();
});

/* ======================= Proposer un produit : message prêt à envoyer, avec le lien du produit ======================= */
/* Adresse de la boutique : à remplacer par les vraies pages produit Seanapps. */
const SHOP_BASE='https://www.seanapps.app/boutique/';
const PROD={
  cale:{n:'capteur de présence d’eau',pr:'178,80 €',slug:'capteur-presence-eau',why:'n’a pas encore de capteur de présence d’eau dans la cale',gain:'Vous seriez prévenu sur votre téléphone dès que de l’eau entre dans la cale, même quand vous n’êtes pas à bord.'},
  porte:{n:'capteur d’ouverture de porte magnétique',pr:'94,80 €',slug:'capteur-ouverture-porte',why:'n’a pas encore de capteur d’ouverture sur la porte de la cabine',gain:'Vous sauriez tout de suite si quelqu’un ouvre la porte de la cabine en votre absence.'},
  trappe:{n:'capteur d’ouverture de trappe mécanique',pr:'202,80 €',slug:'capteur-ouverture-trappe',why:'n’a pas de capteur sur ses trappes et coffres',gain:'Vous seriez alerté dès qu’une trappe ou un coffre est ouvert.'},
  mvt:{n:'détecteur de mouvement',pr:'178,80 €',slug:'detecteur-mouvement',why:'n’a pas encore de détecteur de mouvement dans la cabine',gain:'Vous seriez alerté de toute présence à bord quand le bateau est vide.'},
  antiM:{n:'capteur antivol pour moteur hors-bord',pr:'94,80 €',slug:'capteur-antivol-moteur',why:'n’a pas d’antivol sur son moteur hors-bord',gain:'Vous seriez prévenu si quelqu’un déplace ou démonte votre moteur.'},
  antiA:{n:'capteur antivol pour annexe',pr:'94,80 €',slug:'capteur-antivol-annexe',why:'n’a pas d’antivol sur son annexe',gain:'Vous seriez prévenu si quelqu’un emporte votre annexe.'},
  battS:{n:'capteur de tension de batterie',pr:'310,80 €',slug:'capteur-tension-batterie',why:'ne suit pas encore la tension de toutes ses batteries',gain:'Vous suivriez la charge de vos batteries à distance et seriez prévenu avant qu’elles ne soient vides.'},
  quai:{n:'capteur de prise de quai',pr:'178,80 €',slug:'capteur-prise-de-quai',why:'n’est pas équipé de capteur de prise de quai',gain:'Vous seriez prévenu dès que le courant du ponton est coupé, avant que les batteries ne se vident.'}
};
const prodLink=k=>SHOP_BASE+PROD[k].slug;
const cap1=s=>s.replace(/^./,c=>c.toUpperCase());
S.sent={};S.prop=null;
const sentKey=(b,k)=>b+'|'+k;
function clientName(b){return b.owner==='—'?'':b.owner.split(' ').map(w=>w?w[0].toUpperCase()+w.slice(1):w).join(' ')}
function buildMsg(p){
  const b=boat(p.b),nm=clientName(b),hello=nm?`Bonjour ${nm},`:'Bonjour,';
  const sig='\n\nBien cordialement,\nLaurine G.\nVotre concession Seanapps';
  if(p.k&&PROD[p.k]){const P=PROD[p.k];
    return `${hello}\n\nEn suivant les données de ${b.name} dans l’app Seanapps, j’ai remarqué que votre bateau ${P.why}.\n\n${P.gain}\n\nJe vous propose le ${P.n}, à ${P.pr}. Il se connecte sans fil au boîtier Seanapps déjà installé à bord.\nVoir le produit : ${prodLink(p.k)}\n\nNous pouvons l’installer lors de votre prochain passage. Souhaitez-vous que je vous réserve un créneau ?${sig}`;}
  const o=p.opp;
  return `${hello}\n\nEn suivant les données de ${b.name} dans l’app Seanapps, j’ai remarqué un point à surveiller : ${o.sig.charAt(0).toLowerCase()+o.sig.slice(1)}.\n\nPour éviter une panne ou une mauvaise surprise, je vous propose : ${o.p.charAt(0).toLowerCase()+o.p.slice(1)} (${o.pr.toLowerCase()}).\n\nJe peux vous envoyer un devis détaillé et vous proposer un rendez-vous à l’atelier. Qu’en dites-vous ?${sig}`;
}
function missingFor(k){return withData().filter(b=>V[b.id][k]===undefined)}
function openProp(spec){
  // spec: "boatId|key"  |  "|key" (catalogue)  |  "boatId|opp|texte"
  const [bid,k,txt]=spec.split('|');
  let p;
  if(k==='opp'){const o=oppList().find(x=>x.b===bid&&x.p===decodeURIComponent(txt));p={b:bid,k:o&&o.k||null,opp:o};}
  else{const cands=missingFor(k);p={b:bid||(cands[0]&&cands[0].id)||withData()[0].id,k,opp:null};}
  p.msg=buildMsg(p);S.prop=p;renderProp();
  setTimeout(()=>{const t=document.getElementById('pmsg');if(t)t.focus({preventScroll:true})},30);
}
function renderProp(){
  const el=document.getElementById('pmodal');const p=S.prop;
  if(!p){el.hidden=true;el.innerHTML='';document.body.style.overflow='';return;}
  const b=boat(p.b),isProd=p.k&&PROD[p.k];
  const boats=isProd?[...new Set([b,...missingFor(p.k)])]:[b];
  el.hidden=false;document.body.style.overflow='hidden';
  el.innerHTML=`<div class="pm-scrim" data-pclose></div>
  <div class="pm" role="dialog" aria-modal="true" aria-labelledby="pmt">
    <div class="pm-h"><div><h3 id="pmt">Proposer à ${esc(clientName(b)||'ce client')}</h3><div class="muted" style="font-size:13px">${esc(b.name)}${b.model?` · ${esc(b.model)}`:''}</div></div><button class="btn btn-ghost btn-sm btn-icon" data-pclose aria-label="Fermer sans envoyer" title="Fermer sans envoyer">${ic('x',16)}</button></div>
    <div class="pm-b">
      <div class="pm-row">
        <label class="pm-f"><span>Bateau</span><select id="pboat">${boats.map(x=>`<option value="${x.id}" ${x.id===p.b?'selected':''}>${esc(x.name)} · ${esc(clientName(x)||'sans client')}</option>`).join('')}</select></label>
        <label class="pm-f"><span>Produit</span><select id="pprod">${p.opp&&!isProd?`<option value="">${esc(p.opp.p)} · ${esc(p.opp.pr)}</option>`:''}${Object.entries(PROD).map(([k,P])=>`<option value="${k}" ${k===p.k?'selected':''}>${esc(cap1(P.n))} · ${P.pr}</option>`).join('')}</select></label>
      </div>
      ${isProd?`<div class="pm-link">${ic('share',16)}<span class="muted">Lien du produit</span><a href="${prodLink(p.k)}" target="_blank" rel="noopener">${prodLink(p.k)}</a></div>`:`<div class="pm-link muted">${ic('clip',16)}<span>Service sur devis : pas de page produit, le message propose un devis.</span></div>`}
      <label class="pm-f"><span>Message (vous pouvez le modifier)</span><textarea id="pmsg" rows="14">${esc(p.msg)}</textarea></label>
    </div>
    <div class="pm-foot"><button class="btn btn-out" data-pcopy>${ic('clip',16)} Copier le message</button><button class="btn btn-pri" data-psend>${ic('send',16)} Envoyer dans Messages</button></div>
  </div>`;
}
function sendProp(){
  const p=S.prop,b=boat(p.b),t=document.getElementById('pmsg').value.trim();if(!t)return;
  const nm=clientName(b)||b.name;
  let c=S.convs.find(x=>x.boat===b.name)||S.convs.find(x=>x.name===nm);
  if(!c){c={id:'c'+(S.convs.length+1)+'_'+b.id,name:nm,boat:b.name,bid:b.id,msgs:[]};S.convs.unshift(c);}
  c.msgs.push({me:true,t,h:'À l’instant'});c.last='Vous : '+t.split('\n').find(l=>l.trim()&&!/^Bonjour/.test(l))?.slice(0,80);c.ago='à l’instant';c.date='à l’instant';
  S.sent[sentKey(p.b,p.k||('opp:'+(p.opp&&p.opp.p)))]=true;
  S.prop=null;renderProp();render();toast(`Proposition envoyée à ${nm}`);
}
function linkify(s){return esc(s).replace(/https?:\/\/[^\s<]+/g,u=>`<a href="${u}" target="_blank" rel="noopener">${u}</a>`)}
document.addEventListener('click',e=>{
  const pr=e.target.closest('[data-propose]');
  if(pr){e.preventDefault();e.stopPropagation();openProp(pr.dataset.propose);return;}
  if(!S.prop)return;
  if(e.target.closest('[data-pclose]')){S.prop=null;renderProp();return;}
  if(e.target.closest('[data-psend]')){sendProp();return;}
  if(e.target.closest('[data-pcopy]')){const t=document.getElementById('pmsg');const done=()=>toast('Message copié');
    try{navigator.clipboard.writeText(t.value).then(done,()=>{t.select();toast('Sélectionné : faites Ctrl+C')})}catch(_){t.select();toast('Sélectionné : faites Ctrl+C')}return;}
},true);
document.addEventListener('change',e=>{
  if(!S.prop)return;
  if(e.target.id==='pboat'){S.prop.b=e.target.value;S.prop.msg=buildMsg(S.prop);renderProp();}
  if(e.target.id==='pprod'){const k=e.target.value;if(k){S.prop.k=k;S.prop.opp=S.prop.opp&&S.prop.opp.k===k?S.prop.opp:null;}else{S.prop.k=null;}S.prop.msg=buildMsg(S.prop);renderProp();}
});
document.addEventListener('input',e=>{if(e.target.id==='pmsg'&&S.prop)S.prop.msg=e.target.value;});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.prop){S.prop=null;renderProp();}});

/* ======================= Courbes : cartes comme avant, 7 jours / mois / tout l'historique, vue d'ensemble qui croise les données ======================= */
const XS={
  // Système
  sig:{l:'Réseau du boîtier',sub:'Barres de réseau mobile',u:'/ 5',d:0,c:'--s1',thr:1.5,thrL:'Sous 2 barres : données en retard',below:true},
  hubB:{l:'Batterie du boîtier',sub:'Charge',u:'%',d:0,c:'--s2'},
  sat:{l:'Satellites GPS',sub:'Nombre captés',u:'',d:0,c:'--s3'},
  // Énergie
  batt:{l:'Batterie de service',sub:'Tension',u:'V',d:1,thr:11.8,thrL:'Seuil d’alerte 11,8 V',c:'--s1',below:true},
  battM:{l:'Batterie moteur',sub:'Tension',u:'V',d:1,c:'--s2'},
  quai:{l:'Prise de quai',sub:'Tension reçue du ponton',u:'V',d:0,c:'--s3'},
  sol:{l:'Panneaux solaires',sub:'Puissance produite',u:'W',d:0,c:'--s4'},
  // Sécurité
  porte:{l:'Porte de cabine',sub:'Ouverte ou fermée',u:'',d:0,c:'--s1',bin:['Fermée','Ouverte']},
  mvt:{l:'Détecteur de mouvement',sub:'Présence à bord',u:'',d:0,c:'--s2',bin:['Personne','Présence']},
  cale:{l:'Eau dans la cale',sub:'Sec ou eau détectée',u:'',d:0,c:'--s3',bin:['Sec','Eau']},
  fumee:{l:'Détecteur de fumée',sub:'Fumée ou non',u:'',d:0,c:'--s4',bin:['Rien','Fumée']},
  // Environnement
  hum:{l:'Humidité de la cabine',sub:'Humidité relative',u:'%',d:0,thr:75,thrL:'Au-dessus de 75 % : moisissure',c:'--s2'},
  temp:{l:'Température cabine',sub:'Air intérieur',u:'°C',d:1,c:'--s4'},
  pres:{l:'Pression atmosphérique',sub:'Comme un baromètre',u:'hPa',d:0,c:'--s3'},
  // Usage
  eh:{l:'Moteur',sub:'Régime, 0 quand il est arrêté',u:'tr/min',d:0,c:'--s1'},
  carb:{l:'Carburant',sub:'Niveau du réservoir',u:'%',d:0,c:'--s2'},
  eau:{l:'Eau douce',sub:'Niveau du réservoir',u:'%',d:0,c:'--s3'},
  noires:{l:'Eaux noires',sub:'Niveau du réservoir',u:'%',d:0,c:'--s4'}
};
/* Valeur affichée : texte pour les capteurs ouvert/fermé, nombre + unité sinon */
function fv(k,v,d){const c=XS[k];if(c.bin)return c.bin[v>=.5?1:0];return nf(v,d==null?c.d:d)+(c.u?' '+c.u:'');}
/* Sorties en mer simulées (servent au moteur, aux réservoirs, à la porte…) */
function outing(id,t){const s=seedOf(id),day=Math.floor(t/24),h=((t%24)+24)%24;if(t>HNOW-30||hsh(day,s+3)<.7)return 0;const st=9+Math.floor(hsh(day,s+5)*5),du=2+Math.floor(hsh(day,s+4)*3);return h>=st&&h<st+du?1:(h===st-1||h===st+du)?.5:0;}
const LVL={};
function levels(id){if(LVL[id])return LVL[id];const v=V[id]||{},n=Math.ceil(HNOW-HSTART)+1,c=new Array(n),e=new Array(n),w=new Array(n);
  let lc=v.carb??50,le=v.eau??50,lw=v.noires??20;
  for(let i=n-1;i>=0;i--){const t=HSTART+i;c[i]=lc;e[i]=le;w[i]=lw;const o=outing(id,t)===1;
    if(o){lc+=1.1;le+=2.2;lw-=1.6}
    if(lc>98)lc-=70;if(le>100)le-=75;if(lw<1)lw+=60;}
  return LVL[id]={c,e,w};}

const H0=Date.UTC(2026,10,4)/36e5, HNOW=H0+NOWH, HSTART=Date.UTC(2026,7,1)/36e5;
const WD=['dim.','lun.','mar.','mer.','jeu.','ven.','sam.'],MO=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'],MOL=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const dOf=t=>new Date(t*36e5);
const lblT=t=>{const d=dOf(t);return `${WD[d.getUTCDay()]} ${d.getUTCDate()} ${MO[d.getUTCMonth()]} · ${d.getUTCHours()} h`};
const lblD=t=>{const d=dOf(t);return `${WD[d.getUTCDay()]} ${d.getUTCDate()}`};
const lblDM=t=>{const d=dOf(t);return `${d.getUTCDate()} ${MO[d.getUTCMonth()]}`};
const hsh=(i,s)=>{const x=Math.sin(i*12.9898+s*78.233)*43758.5453;return x-Math.floor(x)};
function seedOf(id){let h=0;for(const c of id)h=(h*31+c.charCodeAt(0))%9973;return h}
function genVal(id,k,t){
  const X=genX(id,k,t);if(X!==undefined)return X;
  const s=seedOf(id),ph=s%17,day=2*Math.PI*t/24,sun=Math.max(0,Math.sin(((t%24+24)%24-7)/12*Math.PI)),n=hsh(Math.floor(t),s+k.length)-.5;
  if(k==='batt')return 12.62+(s%20)/200+.13*sun+.05*Math.sin(2*Math.PI*t/97+ph)+n*.04-(hsh(Math.floor(t/24),s)>.88?.35*Math.exp(-Math.pow((t%24)-21,2)/10):0);
  if(k==='hum'){const base=56+(s%10)+(id==='b6'?Math.max(0,(t-(H0-20*24))/(24*26))*8:0);return base+6*Math.sin(2*Math.PI*t/(24*9)+ph)+2*Math.sin(day)+n*1.4;}
  return 1013+8*Math.sin(2*Math.PI*t/(24*6.3)+ph)+4*Math.sin(2*Math.PI*t/(24*2.1)+ph*2)+n*.5;
}
function genX(id,k,t){
  if(XS[k]&&XS[k].real)return realSeries(XS[k].real,t);
  const v=V[id]||{},s=seedOf(id),n=hsh(Math.floor(t),s+k.length+7)-.5,o=outing(id,t),i=Math.round(t-HSTART),sun=Math.max(0,Math.sin(((t%24+24)%24-7)/12*Math.PI));
  const shoreOff=(id==='b2'&&t>=H0+CUT)||o>0;
  switch(k){
    case 'sig':{const late=id==='b4'&&t>HNOW-3;return late?1:Math.max(2,Math.min(5,Math.round((v.gsm||4)+n*1.6-(hsh(Math.floor(t/6),s)>.93?2:0))));}
    case 'hubB':return Math.min(100,(v.hubB||100)+(shoreOff?-2:0)+n*.6);
    case 'sat':return Math.max(3,Math.round((v.sat||8)+n*3));
    case 'battM':return o===1?13.9+n*.2:(v.battM||12.6)+.05*sun+n*.04;
    case 'quai':return shoreOff?0:229+n*3;
    case 'sol':return v.sol==null?null:Math.max(0,sun*165*(.55+.45*hsh(Math.floor(t/24),s+2))+n*6);
    case 'porte':return o===.5?1:0;
    case 'mvt':return o>0?1:0;
    case 'cale':return v.cale?1:0;
    case 'fumee':return 0;
    case 'eh':return o===1?2300+400*Math.sin(t)+n*120:0;
    case 'carb':return i>=0&&i<levels(id).c.length?levels(id).c[i]:null;
    case 'eau':return i>=0&&i<levels(id).e.length?levels(id).e[i]:null;
    case 'noires':return i>=0&&i<levels(id).w.length?levels(id).w[i]:null;
  }
}
function xval(id,k,t){
  t=Math.round(t);if(t>nowOf(id)||t<HSTART)return null;
  if(k==='temp'){const h=xval(id,'hum',t);if(h==null)return null;const s=seedOf(id);const seas=-4*Math.max(0,(t-HSTART)/(HNOW-HSTART));return 19+seas+2.2*Math.sin(2*Math.PI*((t%24)-9)/24)-(h-62)*.32+(hsh(t,s+9)-.5)*.3;}
  const i=t-H0,ser=serOf(id)[k];
  if(!ser)return genVal(id,k,t);
  if(i>=0&&i<ser.length)return ser[i];
  if(i>=ser.length)return null;
  const g=genVal(id,k,t);
  if(i>-24){const w=(i+24)/24;return g*(1-w)+ser[0]*w;}
  return g;
}
S.ex={per:'7j',y:2026,m:10,mode:'cartes',show:null,mix:null,z:null,boat:null};
const MONTHS=[[2026,7],[2026,8],[2026,9],[2026,10]];
/* « Maintenant » des courbes : le dernier relevé pour un bateau aux données réelles, sinon celui du prototype (mar. 10 nov. 14 h).
   XNOW et XH0 (début de la vue 7 jours) valent pour le bateau affiché dans l'explorateur. */
const REND={};
function nowOf(id){if(typeof RHIST==='undefined'||!RHIST[id])return HNOW;if(REND[id]==null)REND[id]=Math.ceil(Math.max(...RHIST[id].map(P=>P.length?P[P.length-1][0]:0))/3600);return REND[id];}
let XNOW=HNOW,XH0=H0;
function exNowFor(id){XNOW=nowOf(id);XH0=XNOW-NOWH;}
function exRange(){if(S.ex.per==='7j')return [XH0,XNOW];if(S.ex.per==='tout')return [HSTART,XNOW];return [Date.UTC(S.ex.y,S.ex.m,1)/36e5,Date.UTC(S.ex.y,S.ex.m+1,1)/36e5];}
function exWin(){const [a,b]=exRange();if(!S.ex.z)return [a,b];let [z0,z1]=S.ex.z;z0=Math.max(a,z0);z1=Math.min(b,z1);return z1-z0<3?[a,b]:[z0,z1];}
function exDefaults(){if(!S.ex.show)S.ex.show=[];if(S.ex.per==='tout')S.ex.per='7j';S.ex.show=S.ex.show.filter(k=>XS[k]);if(S.ex.show.length<2)S.ex.mode='cartes';}
function niceTicks(lo,hi){const span=hi-lo||1,raw=span/4,p=Math.pow(10,Math.floor(Math.log10(raw))),m=raw/p,st=(m<=1?1:m<=2?2:m<=2.5?2.5:m<=5?5:10)*p;const t0=Math.floor(lo/st)*st,t1=Math.ceil(hi/st)*st,out=[];for(let v=t0;v<=t1+st*.001;v+=st)out.push(+v.toFixed(6));return {ticks:out,lo:out[0],hi:out[out.length-1]}}
let XW=640,XL=50;
function timeTicks(a,b){const span=b-a,steps=[1,2,3,6,12,24,48,72,96,120,168,336,720];const mx=XW<500?4:7;const st=steps.find(s=>span/s<=mx)||720;const out=[];
  const base=st>=24?(S.ex.per==='mois'?exRange()[0]:Math.ceil(a/24)*24):0;for(let t=st>=24?base+Math.ceil((a-base)/st)*st:Math.ceil(a/st)*st;t<=b;t+=st)out.push(t);return {ticks:out,st}}
function tickLbl(t,st,first){if(st<24)return dOf(t).getUTCHours()===0?lblD(t):dOf(t).getUTCHours()+' h';if(S.ex.per==='mois')return dOf(t).getUTCDate()+(first?' '+MO[dOf(t).getUTCMonth()]:'');if(S.ex.per==='tout'||st>=168)return lblDM(t);return lblD(t);}
const XEX={};let xexN=0;
function samples(id,k,a,b){const n=Math.ceil(b-a),step=Math.max(1,Math.floor(n/600)),pts=[];for(let t=Math.ceil(a);t<=b;t+=step)pts.push([t,xval(id,k,t)]);return pts}
function pathOf(pts,x,y,base){let d='',area='',seg=[];const segs=[];pts.forEach(([t,v])=>{if(v==null){if(seg.length)segs.push(seg);seg=[];}else seg.push([t,v])});if(seg.length)segs.push(seg);
  segs.forEach(sg=>{const p=sg.map(([t,v],i)=>`${i?'L':'M'}${x(t).toFixed(1)},${y(v).toFixed(1)}`).join('');d+=p;area+=`${p}L${x(sg[sg.length-1][0]).toFixed(1)},${base}L${x(sg[0][0]).toFixed(1)},${base}Z`;});return {d,area}}
function frame(a,b,h,T,B,W,L,R,x){const tt=timeTicks(a,b);return {grid:tt.ticks.map((t,i)=>`<line class="gd" x1="${x(t)}" x2="${x(t)}" y1="${T}" y2="${h-B}"/><text class="ax" x="${Math.min(Math.max(x(t),L+20),W-R-20)}" y="${h-8}" text-anchor="middle">${tickLbl(t,tt.st,i===0)}</text>`).join(''),
  fut:XNOW<b?`<rect x="${x(Math.max(a,XNOW))}" y="${T}" width="${x(b)-x(Math.max(a,XNOW))}" height="${h-T-B}" class="fut"/>${b-Math.max(a,XNOW)>(b-a)*.12?`<text class="ax" x="${(x(Math.max(a,XNOW))+x(b))/2}" y="${T+16}" text-anchor="middle">À venir</text>`:''}`:''}}
function panelSVG(id,k,a,b,h){
  const pid='xp'+(xexN++),W=XW,cfg=XS[k],L=cfg.bin?Math.max(XL,76):XL,R=14,T=14,B=28;
  const pts=samples(id,k,a,b),vs=pts.map(p=>p[1]).filter(v=>v!=null);
  let lo=vs.length?Math.min(...vs):0,hi=vs.length?Math.max(...vs):1;if(cfg.thr!=null){lo=Math.min(lo,cfg.thr);hi=Math.max(hi,cfg.thr)}
  const pad=(hi-lo)*.12||1,nt=cfg.bin?{ticks:[0,1],lo:-.2,hi:1.25}:niceTicks(lo>=0?Math.max(0,lo-pad):lo-pad,hi+pad);
  const x=t=>L+(W-L-R)*(t-a)/(b-a),y=v=>T+(h-T-B)*(1-(v-nt.lo)/(nt.hi-nt.lo));
  const {d,area}=pathOf(pts,x,y,h-B),fr=frame(a,b,h,T,B,W,L,R,x);
  const ev=(id==='b2'&&H0+CUT>a&&H0+CUT<b&&k==='batt')?`<line class="ev" x1="${x(H0+CUT)}" x2="${x(H0+CUT)}" y1="${T}" y2="${h-B}"/><text class="lbl" x="${x(H0+CUT)-6}" y="${T+12}" text-anchor="end">Prise de quai débranchée</text>`:'';
  const nowv=XNOW>=a&&XNOW<=b?xval(id,k,XNOW):null;
  XEX[pid]={id,keys:[k],a,b,L,R,W,h,T,B,x,ys:{[k]:y},norm:false};
  return `<svg class="xp" data-xp="${pid}" viewBox="0 0 ${W} ${h}" tabindex="0" role="img" aria-label="${esc(cfg.l)} du ${esc(lblT(a))} au ${esc(lblT(b))}">
    ${nt.ticks.map(v=>`<line class="gl" x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}"/><text class="ax" x="${L-8}" y="${y(v)+4}" text-anchor="end">${cfg.bin?cfg.bin[v]:nf(v,cfg.d&&nt.hi-nt.lo<5?1:0)}</text>`).join('')}
    ${fr.grid}${fr.fut}${ev}
    ${cfg.thr!=null?`<line class="thr" x1="${L}" x2="${W-R}" y1="${y(cfg.thr)}" y2="${y(cfg.thr)}"/><text class="lbl" x="${L+8}" y="${y(cfg.thr)-6}">${esc(cfg.thrL)}</text>`:''}
    <path class="ar" d="${area}"/><path class="ln" d="${d}"/>${nowv!=null?`<circle class="dt" cx="${x(XNOW)}" cy="${y(nowv)}" r="4.5"/>`:''}
    <g class="hov" visibility="hidden"><line class="cross" y1="${T}" y2="${h-B}"/><circle class="dt" data-k="${k}" r="5"/><g class="dl"><rect class="dlb" rx="6" height="20"/><text class="dlt" y="${T+14}"></text></g><g class="vl"><rect class="vlb" rx="7" height="26"/><text class="vlt"></text></g></g>
    <rect class="brush" y="${T}" height="${h-T-B}" width="0" visibility="hidden"/>
    <rect x="${L}" y="${T}" width="${W-L-R}" height="${h-T-B}" fill="transparent"/>
  </svg>`;
}
function overlaySVG(id,keys,a,b,h){
  const pid='xp'+(xexN++),W=XW,L=XL,R=XW<500?92:Math.min(150,XW*.24),T=16,B=28;
  const x=t=>L+(W-L-R)*(t-a)/(b-a);const ys={},lines=[];
  keys.forEach(k=>{const pts=samples(id,k,a,b),vs=pts.map(p=>p[1]).filter(v=>v!=null);const lo=Math.min(...vs),hi=Math.max(...vs),sp=(hi-lo)||1;
    const y=v=>T+(h-T-B)*(1-(v-lo)/sp);ys[k]=y;const {d}=pathOf(pts,x,y,h-B);const last=[...pts].reverse().find(p=>p[1]!=null);lines.push({k,d,last,y});});
  const fr=frame(a,b,h,T,B,W,L,R,x);
  // étiquettes directes en bout de courbe, écartées pour ne pas se chevaucher
  const lab=lines.filter(l=>l.last).map(l=>({k:l.k,y:l.y(l.last[1]),x:x(l.last[0])})).sort((p,q)=>p.y-q.y);
  for(let i=1;i<lab.length;i++)if(lab[i].y-lab[i-1].y<16)lab[i].y=lab[i-1].y+16;
  XEX[pid]={id,keys,a,b,L,R,W,h,T,B,x,ys,norm:true};
  return `<svg class="xp" data-xp="${pid}" viewBox="0 0 ${W} ${h}" tabindex="0" role="img" aria-label="Croisement de ${keys.map(k=>XS[k].l).join(', ')}">
    ${[0,.25,.5,.75,1].map(f=>{const yy=T+(h-T-B)*(1-f);return `<line class="gl" x1="${L}" x2="${W-R}" y1="${yy}" y2="${yy}"/><text class="ax" x="${L-8}" y="${yy+4}" text-anchor="end">${f===1?'max':f===0?'min':''}</text>`}).join('')}
    ${fr.grid}${fr.fut}
    ${lines.map(l=>`<path class="ln mix" d="${l.d}" style="stroke:var(${XS[l.k].c})"/>`).join('')}
    ${lab.map(p=>`<circle cx="${p.x}" cy="${p.y}" r="4" style="fill:var(${XS[p.k].c})"/><text class="dl" x="${p.x+8}" y="${p.y+4}">${esc(XS[p.k].l.split(' ')[0])}</text>`).join('')}
    <g class="hov" visibility="hidden"><line class="cross" y1="${T}" y2="${h-B}"/>${keys.map(k=>`<circle class="dt" data-k="${k}" r="5" style="fill:var(${XS[k].c})"/>`).join('')}</g>
    <rect class="brush" y="${T}" height="${h-T-B}" width="0" visibility="hidden"/>
    <rect x="${L}" y="${T}" width="${W-L-R}" height="${h-T-B}" fill="transparent"/>
  </svg>`;
}
function stats(id,k,a,b){const vs=[];for(let t=Math.ceil(a);t<=b;t++){const v=xval(id,k,t);if(v!=null)vs.push([t,v])}if(!vs.length)return null;const c=XS[k],f=v=>c.bin?Math.round(v*100)+' % du temps':fv(k,v);let mi=vs[0],ma=vs[0],s=0;vs.forEach(p=>{if(p[1]<mi[1])mi=p;if(p[1]>ma[1])ma=p;s+=p[1]});return {min:f(mi[1]),max:f(ma[1]),avg:f(s/vs.length),tmin:mi[0],tmax:ma[0],vs}}
function corr(id,k1,k2,a,b){let n=0,s1=0,s2=0,s11=0,s22=0,s12=0;for(let t=Math.ceil(a);t<=b;t++){const u=xval(id,k1,t),v=xval(id,k2,t);if(u==null||v==null)continue;n++;s1+=u;s2+=v;s11+=u*u;s22+=v*v;s12+=u*v}if(n<6)return null;const cv=s12/n-s1*s2/n/n,v1=s11/n-s1*s1/n/n,v2=s22/n-s2*s2/n/n;return v1<=0||v2<=0?null:cv/Math.sqrt(v1*v2)}
function facts(id,k,a,b){const st=stats(id,k,a,b);if(!st)return null;const c=XS[k];
  if(c.bin){const hrs=st.vs.filter(p=>p[1]>=.5).length;return hrs?`${c.l} : « ${c.bin[1].toLowerCase()} » pendant ${hrs} h sur la période.`:`${c.l} : « ${c.bin[0].toLowerCase()} » sur toute la période.`}
  if(c.thr!=null){const above=!c.below;const hrs=st.vs.filter(p=>above?p[1]>c.thr:p[1]<c.thr).length;
    if(hrs){const first=st.vs.find(p=>above?p[1]>c.thr:p[1]<c.thr);return `${c.l} : ${above?'au-dessus de':'sous'} ${nf(c.thr,c.d)} ${c.u} pendant ${hrs} h, à partir du ${lblT(first[0])}.`}
    return `${c.l} : toujours ${above?'sous':'au-dessus de'} ${nf(c.thr,c.d)} ${c.u} sur la période.`}
  if(k==='pres'){let best=0,bt=null;for(let i=24;i<st.vs.length;i++){const dlt=st.vs[i][1]-st.vs[i-24][1];if(dlt<best){best=dlt;bt=st.vs[i][0]}}return best<-3?`Pression : plus forte baisse en 24 h, ${nf(best,0)} hPa jusqu’au ${lblT(bt)} (vent probable).`:'Pression : stable, pas de baisse rapide.'}
  return `${c.l} : de ${st.min} (${lblT(st.tmin)}) à ${st.max} (${lblT(st.tmax)}).`}
function pairText(k1,k2,r){const a=XS[k1].l.toLowerCase(),b=XS[k2].l.toLowerCase(),ar=Math.abs(r);
  const force=ar>=.7?'lien fort':ar>=.4?'lien moyen':'pas de lien net';
  if(ar<.4)return {cls:'none',t:`${cap1(a)} et ${b} : ${force}. Elles évoluent chacune de leur côté.`,r};
  return {cls:r>0?'pos':'neg',t:`${cap1(a)} et ${b} : ${force}. ${r>0?'Quand l’une monte, l’autre monte aussi.':'Quand l’une monte, l’autre baisse.'}`,r};}
function exMeasure(cards){const el=document.getElementById('explorer');let w=el&&el.clientWidth?el.clientWidth:(innerWidth<760?innerWidth-60:900);if(cards&&w>=760&&S.ex.show.length>1)w=(w-14)/2;w-=36;XW=Math.max(300,Math.min(900,Math.round(w)));XL=XW<480?40:50;}
function cardHTML(id,k,z0,z1){const c=XS[k],st=stats(id,k,z0,z1),now=XNOW>=z0&&XNOW<=z1?xval(id,k,XNOW):null;
  return `<section class="card"><div class="card-h"><div><h3>${esc(c.l)}</h3><div class="sub">${esc(c.sub)}${c.u&&!c.bin?', en '+esc(c.u):''}</div></div><div class="total"><small>${now!=null?'Maintenant':'Moyenne'}</small><b>${now!=null?fv(k,now):(st?st.avg:'—')}</b></div></div>
    <div class="card-b">${panelSVG(id,k,z0,z1,230)}${st?`<div class="chart-note">${c.bin?`Sur la période : « ${c.bin[1].toLowerCase()} » <b>${st.avg}</b>`:`Sur la période : min <b>${st.min}</b> · moyenne <b>${st.avg}</b> · max <b>${st.max}</b>`}</div>`:''}</div></section>`;}
function explorerHTML(id){
  exNowFor(id);for(const k in XEX)delete XEX[k];
  if(S.ex.boat!==id){S.ex.boat=id;S.ex.z=null}
  exDefaults();const cards=S.ex.mode==='cartes';exMeasure(cards);
  const [a,b]=exRange(),[z0,z1]=exWin(),zoomed=z0>a||z1<b,mi=MONTHS.findIndex(([y,m])=>y===S.ex.y&&m===S.ex.m);
  const dim=new Date(Date.UTC(S.ex.y,S.ex.m+1,0)).getUTCDate();
  const per=S.ex.per==='7j'?`Du ${lblD(XH0)} au ${lblD(XNOW)} ${MOL[dOf(XNOW).getUTCMonth()]}`:S.ex.per==='tout'?`Tout l’historique : du 1 août au ${dOf(XNOW).getUTCDate()} ${MOL[dOf(XNOW).getUTCMonth()]} 2026`:`Du 1 au ${dim} ${MOL[S.ex.m]} ${S.ex.y}`;
  const bar=`<div class="xbar">
      <div class="seg" role="group" aria-label="Période"><button data-ex-per="7j" aria-pressed="${S.ex.per==='7j'}">7 jours</button><button data-ex-per="mois" aria-pressed="${S.ex.per==='mois'}">Mois</button></div>
      ${S.ex.per==='mois'?`<div class="mnav"><button data-ex-m="-1" ${mi<=0?'disabled':''} aria-label="Mois précédent">${ic('back',16)}</button><b>${cap1(MOL[S.ex.m])} ${S.ex.y}</b><button data-ex-m="1" ${mi>=MONTHS.length-1?'disabled':''} aria-label="Mois suivant">${ic('chev',16)}</button></div>`:''}
      ${S.ex.show.length>=2?`<div class="seg" role="group" aria-label="Affichage" style="margin-left:auto"><button data-ex-mode="cartes" aria-pressed="${cards}">${ic('grid',14)} Séparés</button><button data-ex-mode="ensemble" aria-pressed="${!cards}">${ic('share',14)} Croiser</button></div>`:`<span class="muted xhint">${ic('share',14)} Touchez un 2<sup>e</sup> capteur de la même famille pour croiser les courbes</span>`}
    </div>
    <div class="xsub"><span class="muted">${per}${zoomed?` · zoom : ${lblT(z0)} → ${lblT(z1)}`:''}</span>
      <span class="muted zl">${zoomed?`<span>Molette ou clic : zoomer encore</span> <button class="btn btn-ghost btn-sm" data-ex-z="reset">Voir toute la période</button>`:'Molette ou clic sur une courbe : zoom à cet endroit · glisser : choisir une période'}</span></div>`;
  const pick=(sel,attr,label)=>`<div class="xpick"><span class="muted">${label}</span>${Object.entries(XS).map(([k,c])=>{const on=sel.includes(k);return `<button class="fchip xchip" ${attr}="${k}" aria-pressed="${on}"><i style="background:var(${c.c})"></i>${esc(c.l)}</button>`}).join('')}</div>`;
  if(cards){
    return bar+`<div class="grid ${S.ex.show.length>1?'g2':''} xcards">${S.ex.show.map(k=>cardHTML(id,k,z0,z1)).join('')}</div>`;
  }
  const keys=S.ex.show.slice();
  const pairs=[];for(let i=0;i<keys.length;i++)for(let j=i+1;j<keys.length;j++){const r=corr(id,keys[i],keys[j],z0,z1);if(r!=null)pairs.push(pairText(keys[i],keys[j],r))}
  pairs.sort((p,q)=>Math.abs(q.r)-Math.abs(p.r));
  const fx=keys.map(k=>facts(id,k,z0,z1)).filter(Boolean);
  const evt=id==='b2'&&H0+CUT>z0&&H0+CUT<z1?`<li><b>Événement :</b> prise de quai débranchée le lun. 9 nov. à 18 h. ${keys.includes('batt')?'La batterie commence à baisser juste après.':''}</li>`:'';
  return bar+`
    <section class="card"><div class="card-h"><div><h3>Vue d’ensemble</h3><div class="sub">${keys.length} courbes superposées, chacune ramenée entre son minimum et son maximum pour comparer leurs variations</div></div></div>
      <div class="card-b">${overlaySVG(id,keys,z0,z1,300)}
        <div class="legend">${keys.map(k=>`<span><i style="background:var(${XS[k].c})"></i>${esc(XS[k].l)}</span>`).join('')}</div></div></section>
    <section class="card xres"><div class="card-h"><div><h3>Résultat du croisement</h3><div class="sub">Calculé sur la période affichée${zoomed?' (zoom)':''}</div></div></div>
      <div class="card-b">
        ${pairs.map(p=>`<div class="xpair ${p.cls}"><span class="xr">${p.r>0?'+':'−'}${nf(Math.abs(p.r),2)}</span><span>${esc(p.t)}</span></div>`).join('')}
        <ul class="xfacts">${evt}${fx.map(f=>`<li>${esc(f)}</li>`).join('')}</ul>
        <div class="chart-note">Le chiffre va de −1 à +1 : proche de +1, les deux courbes montent et descendent ensemble ; proche de −1, l’une monte quand l’autre baisse ; proche de 0, pas de lien.</div>
      </div></section>`;
}
let exWheelAcc=0,exWheelRaf=0,exWheelPos=null;
function exWheel(svg,ev){
  exWheelAcc+=ev.deltaY*(ev.deltaMode===1?16:1);exWheelPos={svg,x:ev.clientX,y:ev.clientY};
  if(exWheelRaf)return;
  exWheelRaf=requestAnimationFrame(()=>{exWheelRaf=0;const p=exWheelPos,m=XEX[p.svg.dataset.xp];if(!m){exWheelAcc=0;return}
    const r=p.svg.getBoundingClientRect(),vx=(p.x-r.left)/r.width*m.W,f=Math.min(1,Math.max(0,(vx-m.L)/(m.W-m.L-m.R)));
    const [z0,z1]=exWin(),w=z1-z0,t=z0+f*w,k=Math.exp(exWheelAcc*0.0025);exWheelAcc=0;
    const nw=Math.max(4,w*k);setZoom(t-f*nw,t+(1-f)*nw);hideTip();renderExplorer();exHoverAt(p.x,p.y);});
}
function exHoverAt(x,y){const el=document.elementFromPoint(x,y),svg=el&&el.closest&&el.closest('#explorer svg.xp');if(svg)svg.dispatchEvent(new PointerEvent('pointermove',{clientX:x,clientY:y,bubbles:true}));}
function renderExplorer(){const el=document.getElementById('explorer');if(!el)return;el.innerHTML=explorerHTML(el.dataset.boat);bindExplorer();}
function setZoom(z0,z1){const [a,b]=exRange();let w=z1-z0;if(w>=b-a-0.5){S.ex.z=null;return}w=Math.max(w,4);if(z0<a){z0=a;z1=a+w}if(z1>b){z1=b;z0=b-w}S.ex.z=[z0,z1]}
function tipRows(title,rows,cx,cy){const t=TIP();t.replaceChildren();const h=document.createElement('span');h.textContent=title;t.append(h);rows.forEach(([l,v,c])=>{const r=document.createElement('div');r.className='trow';const k=document.createElement('i');if(c)k.style.background=`var(${c})`;const b=document.createElement('b');b.textContent=v;const s=document.createElement('span');s.textContent=l;r.append(k,b,s);t.append(r)});t.hidden=false;
  const w=t.offsetWidth,hh=t.offsetHeight;let left=cx+16,top=cy-hh-12;if(left+w>innerWidth-8)left=cx-w-16;if(top<8)top=cy+16;t.style.left=Math.max(8,left)+'px';t.style.top=top+'px';}
function bindExplorer(){
  const root=document.getElementById('explorer');if(!root)return;
  const svgs=[...root.querySelectorAll('svg.xp')];
  const tOf=(svg,cx)=>{const m=XEX[svg.dataset.xp],r=svg.getBoundingClientRect(),vx=(cx-r.left)/r.width*m.W;return m.a+(vx-m.L)/(m.W-m.L-m.R)*(m.b-m.a)};
  const showAt=(t,cx,cy)=>{const rows=[];svgs.forEach(s=>{const m=XEX[s.dataset.xp],tt=Math.round(Math.min(m.b,Math.max(m.a,t))),g=s.querySelector('.hov');let any=false;
      m.keys.forEach(k=>{const v=xval(m.id,k,tt),c=g.querySelector(`circle[data-k="${k}"]`);if(v==null){c.setAttribute('visibility','hidden');rows.push([XS[k].l,'—',XS[k].c]);return}any=true;c.setAttribute('visibility','visible');c.setAttribute('cx',m.x(tt));
        let yy;if(m.norm){const y=m.ys[k];yy=y(v)}else yy=m.ys[k](v);c.setAttribute('cy',yy);rows.push([XS[k].l,fv(k,v,XS[k].d===1?2:XS[k].d),XS[k].c])});
      g.setAttribute('visibility',any?'visible':'hidden');const ln=g.querySelector('line');ln.setAttribute('x1',m.x(tt));ln.setAttribute('x2',m.x(tt));
      const vl=g.querySelector('.vl'),dl=g.querySelector('.dl');
      if(vl&&any){const k=m.keys[0],v=xval(m.id,k,tt),X=m.x(tt),Y=m.ys[k](v),tx=vl.querySelector('text'),rb=vl.querySelector('rect');
        tx.textContent=fv(k,v,XS[k].d===1?2:XS[k].d);const w=tx.getComputedTextLength()+18,right=X+12+w<m.W-m.R;
        const bx=right?X+12:X-12-w,by=Math.min(Math.max(Y-13,m.T),m.h-m.B-26);rb.setAttribute('x',bx);rb.setAttribute('y',by);rb.setAttribute('width',w);tx.setAttribute('x',bx+9);tx.setAttribute('y',by+17);
        const dt=dl.querySelector('text'),db=dl.querySelector('rect');dt.textContent=lblT(tt);const dw=dt.getComputedTextLength()+14,dx=Math.min(Math.max(X-dw/2,m.L),m.W-m.R-dw);db.setAttribute('x',dx);db.setAttribute('y',m.T);db.setAttribute('width',dw);dt.setAttribute('x',dx+7);}
    });
    const uniq=[];rows.forEach(r=>{if(!uniq.some(u=>u[0]===r[0]))uniq.push(r)});if(S.ex.mode==='cartes')hideTip();else tipRows(lblT(Math.round(t)),uniq,cx,cy);};
  const hideAll=()=>{svgs.forEach(s=>s.querySelector('.hov').setAttribute('visibility','hidden'));hideTip();};
  let drag=null;
  svgs.forEach(svg=>{
    const m=XEX[svg.dataset.xp];
    svg.addEventListener('pointerdown',e=>{if(e.button)return;drag={t0:tOf(svg,e.clientX),svg,px:e.clientX};try{svg.setPointerCapture(e.pointerId)}catch(_){}});
    svg.addEventListener('pointermove',e=>{const t=tOf(svg,e.clientX);showAt(t,e.clientX,e.clientY);
      if(drag&&drag.svg===svg){const t0=Math.max(m.a,Math.min(drag.t0,t)),t1=Math.min(m.b,Math.max(drag.t0,t));svgs.forEach(s=>{const mm=XEX[s.dataset.xp],b2=s.querySelector('.brush');b2.setAttribute('x',mm.x(t0));b2.setAttribute('width',Math.max(0,mm.x(t1)-mm.x(t0)));b2.setAttribute('visibility','visible')});}});
    svg.addEventListener('pointerup',e=>{if(!drag)return;const t=tOf(svg,e.clientX),t0=Math.min(drag.t0,t),t1=Math.max(drag.t0,t),moved=Math.abs(e.clientX-drag.px);drag=null;
      if(moved>6&&t1-t0>=1){setZoom(t0,t1);hideTip();renderExplorer();}else{svgs.forEach(s=>s.querySelector('.brush').setAttribute('visibility','hidden'));const [z0,z1]=exWin(),w=z1-z0;if(w>8){setZoom(t-w/4,t+w/4);hideTip();renderExplorer();exHoverAt(e.clientX,e.clientY);}}});
    svg.addEventListener('pointerleave',()=>{if(!drag)hideAll();});
    svg.addEventListener('wheel',ev=>{ev.preventDefault();exWheel(svg,ev);},{passive:false});
    svg.addEventListener('focus',()=>{const r=svg.getBoundingClientRect();showAt(Math.min(m.b,XNOW),r.right-40,r.top+20)});
    svg.addEventListener('blur',hideAll);
    svg.addEventListener('keydown',e=>{if(e.key==='Escape'){S.ex.z=null;renderExplorer();}});
  });
}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-ex-per],[data-ex-m],[data-ex-mode],[data-ex-show],[data-ex-mix],[data-ex-z]');if(!el||!el.closest('#explorer'))return;
  e.stopPropagation();
  const d=el.dataset;
  if(d.exPer){S.ex.per=d.exPer;S.ex.z=null;if(d.exPer==='mois'){S.ex.y=2026;S.ex.m=10}}
  else if(d.exM){const i=MONTHS.findIndex(([y,m])=>y===S.ex.y&&m===S.ex.m)+(+d.exM);if(MONTHS[i]){[S.ex.y,S.ex.m]=MONTHS[i];S.ex.z=null}}
  else if(d.exMode){S.ex.mode=d.exMode}
  else if(d.exShow){const k=d.exShow,s=S.ex.show;S.ex.show=s.includes(k)?(s.length>1?s.filter(x=>x!==k):s):[...s,k]}
  else if(d.exMix){const k=d.exMix,s=S.ex.mix;if(s.includes(k)){if(s.length>2)S.ex.mix=s.filter(x=>x!==k);else toast('Choisissez au moins 2 courbes à croiser')}else S.ex.mix=[...s,k]}
  else if(d.exZ){S.ex.z=null}
  hideTip();renderExplorer();
},true);

/* ======================= Guide des capteurs : bouton ⓘ en haut de la page Capteurs ======================= */
S.info=false;S.infoFam=null;
/* Les 5 familles de la fiche capteurs, reliées aux familles du fichier des 169 capteurs */
const CMAP={systeme:['boitier','verifier'],energie:['batteries'],securite:['securite'],environnement:['meteo','navigation'],usage:['moteur','reservoirs','confort']};
const CDESC={
  systeme:'Le boîtier Seanapps lui-même : réseau mobile, Bluetooth, position GPS, alimentation du boîtier et des capteurs sans fil. Si cette famille va mal, les autres valeurs arrivent en retard ou plus du tout.',
  energie:'Tout ce qui fournit ou stocke l’électricité : batteries de service et moteur, prise de quai, panneaux solaires, chargeurs et convertisseurs.',
  securite:'Ce qui protège le bateau quand personne n’est à bord : eau dans la cale, portes et trappes, présence, fumée.',
  environnement:'L’air et l’eau autour et dans le bateau : température, humidité, pression, vent, vitesse, profondeur.',
  usage:'Comment le bateau est utilisé : moteurs et heures de marche, carburant, réservoirs d’eau, confort à bord.'};
const famOf5=k=>Object.keys(CMAP).find(f=>CMAP[f].includes(k))||'systeme';
const infoFamBtn=f=>`<button class="ibtn ibtn-s" data-info-fam="${f}" aria-label="Guide de la famille ${esc(CFAM.find(x=>x.id===f).l)}" title="Guide : ${esc(CFAM.find(x=>x.id===f).l)}">${ic('info',18)}</button>`;
const infoBtn=()=>`<button class="ibtn" data-info aria-label="Guide des capteurs : les 169 capteurs et comment lire les valeurs" title="Guide des capteurs">${ic('info',22)}</button>`;
function openInfo(f){S.info=true;S.infoFam=f||null;S.q='';renderInfo();setTimeout(()=>{const q=document.getElementById('sq');if(q)q.focus({preventScroll:true})},40);}
function closeInfo(){S.info=false;S.infoFam=null;
/* Les 5 familles de la fiche capteurs, reliées aux familles du fichier des 169 capteurs */
const CMAP={systeme:['boitier','verifier'],energie:['batteries'],securite:['securite'],environnement:['meteo','navigation'],usage:['moteur','reservoirs','confort']};
const CDESC={
  systeme:'Le boîtier Seanapps lui-même : réseau mobile, Bluetooth, position GPS, alimentation du boîtier et des capteurs sans fil. Si cette famille va mal, les autres valeurs arrivent en retard ou plus du tout.',
  energie:'Tout ce qui fournit ou stocke l’électricité : batteries de service et moteur, prise de quai, panneaux solaires, chargeurs et convertisseurs.',
  securite:'Ce qui protège le bateau quand personne n’est à bord : eau dans la cale, portes et trappes, présence, fumée.',
  environnement:'L’air et l’eau autour et dans le bateau : température, humidité, pression, vent, vitesse, profondeur.',
  usage:'Comment le bateau est utilisé : moteurs et heures de marche, carburant, réservoirs d’eau, confort à bord.'};
const famOf5=k=>Object.keys(CMAP).find(f=>CMAP[f].includes(k))||'systeme';
const infoFamBtn=f=>`<button class="ibtn ibtn-s" data-info-fam="${f}" aria-label="Guide de la famille ${esc(CFAM.find(x=>x.id===f).l)}" title="Guide : ${esc(CFAM.find(x=>x.id===f).l)}">${ic('info',18)}</button>`;renderInfo();const b=document.querySelector('[data-info]');if(b)b.focus({preventScroll:true});}
function renderInfo(){
  const el=document.getElementById('infod');if(!el)return;
  if(!S.info){el.hidden=true;el.innerHTML='';return;}
  el.hidden=false;
  el.innerHTML=`<div class="id-scrim" data-iclose></div>
  <aside class="id" role="dialog" aria-modal="true" aria-labelledby="idt">
    <div class="id-h"><div><h3 id="idt">${S.infoFam?esc(CFAM.find(x=>x.id===S.infoFam).l):'Guide des capteurs'}</h3><div class="muted" style="font-size:13px">${S.infoFam?`Guide de la famille · ${SENSORS.filter(x=>famOf5(x[2])===S.infoFam).length} capteurs sur ${SENSORS.length}`:`Les ${SENSORS.length} capteurs du fichier, expliqués simplement`}</div></div><button class="btn btn-ghost btn-sm btn-icon" data-iclose aria-label="Fermer le guide" title="Fermer le guide">${ic('x',16)}</button></div>
    <div class="id-b">
      ${S.infoFam?`<div class="id-sec"><div class="tdl">Ce que regroupe cette famille</div><p style="margin:0;font-size:14px;line-height:1.5">${CDESC[S.infoFam]}</p></div>`:''}
      ${S.infoFam?`<div class="id-sec"><div class="tdl">Chercher un capteur</div>${listSection()}</div>`:''}
      <div class="id-sec"><div class="tdl">Comment lire les valeurs</div>
        <div class="types3 id-types">
        <div class="vt"><span class="gz">OUI/NON</span><p><b>Oui / Non</b> : la porte est ouverte ou fermée, il y a de l’eau ou pas. Dans le fichier : 0 = non, 1 = oui.</p></div>
        <div class="vt"><span class="gz">68 %</span><p><b>Pourcentage</b> : une jauge, comme la batterie d’un téléphone ou le niveau d’un réservoir.</p></div>
        <div class="vt"><span class="gz">12,6 V</span><p><b>Mesure</b> : un chiffre avec une unité (volts, °C, heures, hPa…).</p></div></div></div>
      ${S.infoFam?'':`<div class="id-sec"><div class="tdl">Les ${SENSORS.length} capteurs</div>${listSection()}</div>`}
    </div>
  </aside>`;
}
document.addEventListener('click',e=>{
  const fb=e.target.closest('[data-info-fam]');if(fb){e.preventDefault();e.stopPropagation();openInfo(fb.dataset.infoFam);return;}
  if(e.target.closest('[data-info]')){e.preventDefault();openInfo();return;}
  if(S.info&&e.target.closest('[data-iclose]')){closeInfo();}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.info)closeInfo();});

/* ======================= Déclaration de stock : écran Seanapps Pro + « À régulariser » ======================= */
const REG=[
  {id:'s1',name:'Oceanis 30.1',hin:'FR-BEN30E112',months:42,prio:'crit',reasons:['Boîtier activé le 14/06/2024','En stock depuis 42 mois'],guess:{date:'2024-06-14',client:'P. Garnier',why:'boîtier activé et app client connectée'}},
  {id:'s4',name:'Gran Turismo 36',hin:'FR-BEN36G771',months:33,prio:'crit',reasons:['Boîtier activé le 02/09/2025','64 h moteur depuis'],guess:{date:'2025-09-02',client:'',why:'boîtier activé, 64 h moteur enregistrées'}},
  {id:'s7',name:'Merry Fisher 795',hin:'FR-JEA79M305',months:29,prio:'crit',reasons:['Boîtier activé le 21/03/2026','App client connectée'],guess:{date:'2026-03-21',client:'L. Martin',why:'le client a appairé son bateau dans l’app'}},
  {id:'s2',name:'Antares 9',hin:'FR-BEN9A2208',months:20,prio:'crit',reasons:['« En livraison », date prévue dépassée (03/2025)']},
  {id:'s3',name:'Flyer 8 SUNdeck',hin:'FR-BEN8F0937',months:38,prio:'crit',reasons:['En stock depuis 38 mois']},
  {id:'s5',name:'First 27',hin:'FR-BEN27F114',months:14,prio:'warn',reasons:['« En commande », production terminée']},
  {id:'s6',name:'Cap Camarat 7.5',hin:'FR-JEA75C442',months:27,prio:'warn',reasons:['En stock depuis 27 mois']},
  {id:'s8',name:'Sun Odyssey 410',hin:'FR-JEA41S208',months:25,prio:'warn',reasons:['En stock depuis 25 mois']}
];
const STK=[
  {id:'k1',name:'Oceanis 34.1',hin:'FR-BEN34O551',months:3},
  {id:'k2',name:'Antares 7',hin:'FR-BEN7A1093',months:5},
  {id:'k3',name:'Leader 33',hin:'FR-JEA33L770',months:1},
  {id:'k4',name:'Noroît · Flyer 8',hin:'FR-BEN31000',months:2}
];
const ANS={livre:'Livré au client',stock:'Toujours en stock',ailleurs:'Vendu ou transféré ailleurs',verif:'À vérifier'};
Object.assign(S,{reg:{},regSel:new Set(),stkSel:new Set(),stkDone:new Set(),regDone:new Set(),stkF:'all',stkFOpen:false,stkOpen:{reg:true,todo:true,done:false},regEdit:null});
const frD=d=>d?d.split('-').reverse().join('/'):'';
function stockPct(){const tot=REG.length+STK.length;const done=S.regDone.size+S.stkDone.size;return Math.round(done/tot*100)}
function regLeft(){return REG.filter(r=>!S.regDone.has(r.id))}
function regRow(r){
  const a=S.reg[r.id],sel=S.regSel.has(r.id),editing=S.regEdit===r.id||(a&&a.a==='livre'&&a.editing);
  return `<div class="srow ${a?'answered':''}">
    <input type="checkbox" class="scb" data-rsel="${r.id}" ${sel?'checked':''} aria-label="Sélectionner ${esc(r.name)}">
    <div class="sbody">
      <div class="shead"><b>${esc(r.name)}</b><span class="muted">HIN : ${r.hin}</span><span class="chip ${r.prio==='crit'?'c-red':'c-orange'}">${r.prio==='crit'?'Priorité forte':'À vérifier'}</span></div>
      <div class="sreasons">${r.reasons.map(x=>`<span class="sreason">${ic(/Boîtier|App|moteur/.test(x)?'signal':/livraison|commande/.test(x)?'alert':'clock',14)}${esc(x)}</span>`).join('')}</div>
      ${a&&!editing?`<div class="sdone">${ic('check',16,2.4)}<span><b>${ANS[a.a]}</b>${a.a==='livre'?` le ${frD(a.date)}${a.client?` · ${esc(a.client)}`:''}`:''}</span><button class="btn btn-ghost btn-xs" data-redit="${r.id}">Modifier</button></div>`
      : r.guess&&!editing?`<div class="sguess"><div><b>Mise en service probable le ${frD(r.guess.date)}</b>${r.guess.client?` · client ${esc(r.guess.client)}`:''}<div class="muted" style="font-size:12.5px">Déduit des données : ${esc(r.guess.why)}.</div></div>
          <div class="sgact"><button class="btn btn-out btn-xs" data-rconf="${r.id}">Confirmer</button><button class="btn btn-ghost btn-xs" data-redit="${r.id}">Choisir une autre réponse</button></div></div>`
      : `<div class="squest">Que devient ce bateau ?</div><div class="sans">${Object.entries(ANS).map(([k,l])=>`<button class="fchip" data-rans="${r.id}|${k}" aria-pressed="${a&&a.a===k}">${l}</button>`).join('')}</div>
        ${a&&a.a==='livre'?`<div class="sfields"><label>Date de mise en service<input type="date" id="rd-${r.id}" value="${a.date||''}"></label><label>Client<input type="text" id="rc-${r.id}" value="${esc(a.client||'')}" placeholder="Nom du propriétaire"></label><button class="btn btn-out btn-xs" data-rsave="${r.id}">Enregistrer</button></div>`:''}`}
    </div></div>`;
}
function stkRow(s){const sel=S.stkSel.has(s.id);return `<label class="srow simple"><input type="checkbox" class="scb" data-ssel="${s.id}" ${sel?'checked':''}><div class="sbody"><div class="shead"><b>${esc(s.name)}</b><span class="muted">HIN : ${s.hin}</span><span class="muted">En stock depuis ${s.months} mois</span></div></div></label>`}
function vStock(){
  const left=regLeft(),f=S.stkF;
  const regList=left.filter(r=>f==='all'||(f==='boitier'&&r.guess)||(f==='crit'&&r.prio==='crit')||(f==='warn'&&r.prio==='warn'));
  const todo=STK.filter(s=>!S.stkDone.has(s.id)),done=[...REG.filter(r=>S.regDone.has(r.id)).map(r=>({n:r.name,t:ANS[S.reg[r.id].a]+(S.reg[r.id].a==='livre'?` le ${frD(S.reg[r.id].date)}`:'')})),...STK.filter(s=>S.stkDone.has(s.id)).map(s=>({n:s.name,t:'Confirmé en stock'}))];
  const pct=stockPct(),ok=pct===100,ready=REG.filter(r=>S.reg[r.id]&&!S.reg[r.id].editing&&!S.regDone.has(r.id)).length+S.stkSel.size;
  const nsel=S.regSel.size;
  const sec=(k,title,count,body,extra='')=>`<section class="sacc"><button class="sacc-h" data-sacc="${k}" aria-expanded="${S.stkOpen[k]}"><span>${title}${count!=null?` <span class="scount">${count}</span>`:''}</span>${extra}<span class="xch ${S.stkOpen[k]?'open':''}">${ic('chev',18)}</span></button>${S.stkOpen[k]?`<div class="sacc-b">${body}</div>`:''}</section>`;
  return `<div class="top"><div class="h1">Déclaration de stock</div><span class="muted">Novembre 2026</span></div>
  <div class="wrap stockwrap">
    <div class="sbar"><button class="btn btn-out" data-sfopen aria-expanded="${S.stkFOpen}">Filtres ${ic('filter',18)}</button>
      ${S.stkFOpen?`<div class="fchips">${[['all','Tous'],['boitier','Boîtier déjà activé'],['crit','Priorité forte'],['warn','À vérifier']].map(([k,l])=>`<button class="fchip" data-sf="${k}" aria-pressed="${f===k}">${l}</button>`).join('')}</div>`:''}</div>
    ${left.length?sec('reg',`À régulariser ${NEW}`,left.length,`
      <p class="muted" style="margin:0 0 10px">Ces bateaux sont en stock depuis plus de 23 mois ou ont un statut qui se contredit. Dites-nous ce qu’ils sont devenus : quand les données le permettent, la réponse est déjà préparée.</p>
      ${nsel?`<div class="sbulk"><b>${nsel} sélectionné${nsel>1?'s':''}</b><span class="muted">Appliquer :</span>${['stock','ailleurs','verif'].map(k=>`<button class="btn btn-out btn-xs" data-rbulk="${k}">${ANS[k]}</button>`).join('')}<button class="btn btn-ghost btn-xs" data-rbulk="none">Désélectionner</button></div>`:''}
      ${regList.map(regRow).join('')||'<div class="muted">Aucun bateau pour ce filtre.</div>'}`):''}
    ${sec('todo','État de stock à confirmer',null,todo.length?`<div class="sall"><label><input type="checkbox" data-sselall ${todo.every(s=>S.stkSel.has(s.id))?'checked':''}> Tout sélectionner</label></div>${todo.map(stkRow).join('')}`:'<div class="muted">Aucun bateau</div>')}
    ${sec('done','État de stock confirmé',done.length||null,done.length?done.map(d=>`<div class="act"><span class="b" style="background:var(--green)"></span><span style="flex:1"><b style="font-weight:500">${esc(d.n)}</b></span><span class="muted">${esc(d.t)}</span></div>`).join(''):'<div class="muted">Aucun bateau</div>')}
  </div>
  <div class="sfoot"><b class="${ok?'okc':''}">${ok?'Déclaration effectuée':'Déclaration non effectuée'}</b><span class="sfi" data-tip="Part des bateaux confirmés ou régularisés ce mois-ci|Les bateaux à régulariser comptent dans ce pourcentage">${ic('info',16)}</span>
    <span class="muted">Pourcentage de déclaration : ${pct} %</span><span class="sprog"><i style="width:${pct}%;background:${ok?'var(--green)':'var(--red)'}"></i></span>
    <button class="btn btn-pri" data-svalid ${ready?'':'disabled'}>Valider la sélection${ready?` (${ready})`:''}</button></div>`;
}
function stockValidate(){
  let n=0;REG.forEach(r=>{const a=S.reg[r.id];if(a&&!a.editing&&!S.regDone.has(r.id)){S.regDone.add(r.id);n++}});
  S.stkSel.forEach(id=>{S.stkDone.add(id);n++});S.stkSel.clear();S.regSel.clear();
  if(stockPct()===100){doneTask('t2');S.stkOpen.done=true;}
  render();toast(`Déclaration envoyée : ${n} bateau${n>1?'x':''}`);checkAllDone();
}
document.addEventListener('click',e=>{
  if(route()!=='stock'&&!e.target.closest('[data-rmail]'))return;
  const t=e.target,c=s=>t.closest(s);let el;
  if(el=c('[data-rmail]')){e.preventDefault();const [id,k]=el.dataset.rmail.split('|');const r=REG.find(x=>x.id===id);S.reg[id]=k==='livre'&&r.guess?{a:'livre',date:r.guess.date,client:r.guess.client}:{a:k};S.stkOpen.reg=true;location.hash='#stock';setTimeout(()=>toast('Réponse préparée : il reste à valider'),80);return;}
  if(c('[data-sfopen]')){S.stkFOpen=!S.stkFOpen;render();return;}
  if(el=c('[data-sf]')){S.stkF=el.dataset.sf;render();return;}
  if(el=c('[data-sacc]')){const k=el.dataset.sacc;S.stkOpen[k]=!S.stkOpen[k];render();return;}
  if(el=c('[data-rconf]')){const r=REG.find(x=>x.id===el.dataset.rconf);S.reg[r.id]={a:'livre',date:r.guess.date,client:r.guess.client};render();toast(`${r.name} : mise en service confirmée`);return;}
  if(el=c('[data-redit]')){const id=el.dataset.redit;S.regEdit=id;if(S.reg[id])S.reg[id].editing=S.reg[id].a==='livre';else S.reg[id]=undefined;render();return;}
  if(el=c('[data-rans]')){const [id,k]=el.dataset.rans.split('|');const r=REG.find(x=>x.id===id);S.reg[id]={a:k,editing:k==='livre',date:k==='livre'&&r.guess?r.guess.date:'',client:k==='livre'&&r.guess?r.guess.client:''};if(k!=='livre')S.regEdit=null;else S.regEdit=id;render();return;}
  if(el=c('[data-rsave]')){const id=el.dataset.rsave,d=document.getElementById('rd-'+id).value,cl=document.getElementById('rc-'+id).value.trim();if(!d){toast('Indiquez la date de mise en service');return;}S.reg[id]={a:'livre',date:d,client:cl};S.regEdit=null;render();return;}
  if(el=c('[data-rbulk]')){const k=el.dataset.rbulk;if(k!=='none')S.regSel.forEach(id=>{S.reg[id]={a:k}});S.regSel.clear();render();if(k!=='none')toast(`Réponse appliquée : ${ANS[k]}`);return;}
  if(c('[data-svalid]')){stockValidate();return;}
},true);
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.dataset.rsel){t.checked?S.regSel.add(t.dataset.rsel):S.regSel.delete(t.dataset.rsel);render();}
  else if(t.dataset.ssel){t.checked?S.stkSel.add(t.dataset.ssel):S.stkSel.delete(t.dataset.ssel);render();}
  else if('sselall' in t.dataset){STK.filter(s=>!S.stkDone.has(s.id)).forEach(s=>t.checked?S.stkSel.add(s.id):S.stkSel.delete(s.id));render();}
});

/* ======================= Guides : visite de bienvenue et nouveautés (écran assombri + bulle) ======================= */
const TOURS={
  bienvenue:{t:'Visite de l’app',steps:[
    {title:'Bienvenue dans Seanapps Pro',text:'En une minute, voici où trouver l’essentiel. Vous pouvez passer la visite à tout moment et la revoir depuis « Guide et nouveautés », dans le menu.',center:true,cta:'Commencer'},
    {go:{hash:'dashboard'},sel:['.tabk'],title:'Une case, un sujet',text:'Chaque case donne un chiffre clé. Tapez dessus pour déplier le détail en dessous.',click:true},
    {sel:['.gbar .gin'],title:'Cherchez tout ici',text:'Un capteur, un bateau, un client ou un écran. Des recherches sont conseillées selon votre métier. Raccourci clavier : la touche « / ».'},
    {go:{hash:'capteurs',capBoat:null,dev:null},sel:['.nav a[href="#capteurs"]','#menuBtn'],title:'Les capteurs de tout le parc',text:'Une ligne par bateau, une colonne par capteur : seuls les problèmes ressortent en couleur.'},
    {go:{hash:'capteurs',capBoat:null,dev:null},sel:['.mx tbody tr:first-child .bc'],title:'Tapez sur un bateau',text:'Vous le voyez zone par zone, avec son journal et ses courbes. Tapez sur le nom d’une colonne pour comparer un capteur sur tout le parc.'},
    {go:{hash:'capteurs',capBoat:null},sel:['[data-info]'],title:'Le guide des 169 capteurs',text:'Ce bouton explique chaque capteur et comment lire ses valeurs.'},
    {go:{hash:'stock'},sel:['.nav a[href="#stock"]','#menuBtn'],title:'Déclaration de stock',text:'Chaque mois, vous confirmez votre stock. Les bateaux à régulariser arrivent en premier, avec la réponse déjà préparée quand c’est possible.'},
    {sel:['.nav a[data-guide]','#menuBtn'],title:'Revoir ce guide',text:'« Guide et nouveautés », dans le menu, relance cette visite ou montre ce qui est nouveau.'},
    {title:'C’est parti',text:'Votre tableau de bord est réglé sur votre métier. Bonne navigation !',center:true,cta:'Terminer'}
  ]},
  nouveautes:{t:'Nouveautés de la version',ver:'v11',intro:'Bateaux à régulariser dans la déclaration de stock, nouvelle vue du bateau, et ce guide.',steps:[
    {go:{hash:'stock'},sel:['.sacc-h'],title:'Nouveau : À régulariser',text:'Les bateaux en stock depuis plus de 23 mois, ou dont le statut se contredit, arrivent en tête de la déclaration.',badge:true},
    {go:{hash:'stock'},sel:['.sguess'],title:'La réponse est déjà préparée',text:'Quand le boîtier est activé, la date de mise en service est déduite. Tapez « Confirmer » pour essayer.',badge:true,click:'[data-rconf]'},
    {go:{hash:'stock'},sel:['.sfoot'],title:'Validez, le pourcentage monte',text:'Les réponses sont envoyées avec « Validez la sélection ». À 100 %, la déclaration est faite.',badge:true},
    {go:{hash:'bilan'},sel:['.mreg'],title:'Ou répondez depuis le mail du lundi',text:'Deux boutons par bateau : la réponse arrive préparée dans la déclaration.',badge:true},
    {go:{hash:'capteurs',capBoat:'b2'},sel:['.plan-blk'],title:'Nouveau : le bateau zone par zone',text:'Une pastille par équipement, colorée selon son état, et la liste des zones à droite. Tapez sur une pastille ou une ligne.',badge:true}
  ]}
};
let TOUR=null;
function tKey(k){try{return localStorage.getItem(k)}catch(_){return null}}
function tSet(k,v){try{localStorage.setItem(k,v)}catch(_){}}
function visibleEl(sels){for(const s of sels||[]){const el=[...document.querySelectorAll(s)].find(e=>{const r=e.getBoundingClientRect();return r.width>2&&r.height>2&&r.right>0&&r.left<innerWidth&&getComputedStyle(e).visibility!=='hidden'});if(el)return el}return null}
function startTour(name){closeNewsCard();TOUR={name,i:0,last:0};document.getElementById('tour').hidden=false;stepTour(0);}
function endTour(done){const n=TOUR&&TOUR.name;TOUR=null;const el=document.getElementById('tour');el.hidden=true;el.innerHTML='';
  if(n==='bienvenue'){tSet('sp-tour-done','1');}if(n==='nouveautes'||n==='bienvenue')tSet('sp-news-seen',TOURS.nouveautes.ver);
  if(n==='bienvenue'&&done)toast('Visite terminée');}
function stepTour(i){
  const steps=TOURS[TOUR.name].steps;if(i<0)i=0;if(i>=steps.length){endTour(true);return}
  TOUR.i=i;const s=steps[i];
  if(s.only&&S.user!==s.only){const d=i>=TOUR.last?1:-1;TOUR.last=i;return stepTour(i+d);}TOUR.last=i;
  if(s.go)goNode(s.go);
  setTimeout(()=>{const el=s.center?null:visibleEl(s.sel);if(el)el.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});setTimeout(()=>drawTour(el),40)},s.go?140:20);
}
function drawTour(el){
  if(!TOUR)return;const steps=TOURS[TOUR.name].steps,s=steps[TOUR.i],root=document.getElementById('tour');
  const W=innerWidth,H=innerHeight,pad=8;let hole='',r=null;
  if(el){const b=el.getBoundingClientRect();r={x:Math.max(4,b.left-pad),y:Math.max(4,b.top-pad),w:Math.min(W-8,b.width+pad*2),h:Math.min(H-8,b.height+pad*2)};
    const rr=10;hole=`M${r.x+rr},${r.y}H${r.x+r.w-rr}Q${r.x+r.w},${r.y} ${r.x+r.w},${r.y+rr}V${r.y+r.h-rr}Q${r.x+r.w},${r.y+r.h} ${r.x+r.w-rr},${r.y+r.h}H${r.x+rr}Q${r.x},${r.y+r.h} ${r.x},${r.y+r.h-rr}V${r.y+rr}Q${r.x},${r.y} ${r.x+rr},${r.y}Z`;}
  const vis=steps.map((x,k)=>k).filter(k=>!steps[k].only||steps[k].only===S.user),pos=vis.indexOf(TOUR.i),n=vis.length,last=pos===n-1,first=pos===0;
  root.innerHTML=`<svg class="tour-mask" width="${W}" height="${H}" aria-hidden="true"><path d="M0,0H${W}V${H}H0Z${hole}" fill-rule="evenodd"/></svg>
    ${r?`<div class="tour-ring" style="left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px"></div>`:''}
    <div class="tour-pop ${r?'':'center'}" role="dialog" aria-modal="true" aria-labelledby="tourt">
      <div class="tour-top">${s.badge?`<span class="chip c-new">Nouveau</span>`:`<span class="muted">${TOURS[TOUR.name].t}</span>`}<span class="muted">${pos+1} / ${n}</span></div>
      <h3 id="tourt">${esc(s.title)}</h3><p>${esc(s.text)}</p>
      ${s.click&&r?`<div class="tour-hint">${ic('sparkle',15)} Vous pouvez taper sur la zone éclairée.</div>`:''}
      <div class="tour-dots">${vis.map(k=>`<i class="${k===TOUR.i?'on':''}"></i>`).join('')}</div>
      <div class="tour-act">${last?'':`<button class="btn btn-ghost btn-sm" data-tour="skip">Passer</button>`}<span style="flex:1"></span>${first?'':`<button class="btn btn-ghost btn-sm" data-tour="prev">Précédent</button>`}<button class="btn btn-pri btn-sm" data-tour="next">${s.cta||(last?'Terminer':'Suivant')}</button></div>
    </div>`;
  const pop=root.querySelector('.tour-pop');
  if(r){const pw=pop.offsetWidth,ph=pop.offsetHeight,m=12;let top=r.y+r.h+m,left=r.x;
    if(top+ph>H-8){top=r.y-ph-m}if(top<8){top=Math.min(H-ph-8,Math.max(8,r.y+r.h/2-ph/2));left=r.x+r.w+m;if(left+pw>W-8)left=r.x-pw-m}
    left=Math.max(8,Math.min(W-pw-8,left));top=Math.max(8,Math.min(H-ph-8,top));pop.style.left=left+'px';pop.style.top=top+'px';}
  const nb=pop.querySelector('[data-tour="next"]');if(nb)nb.focus({preventScroll:true});
  if(el&&s.click){const tgt=typeof s.click==='string'?el.querySelector(s.click)||el:el;const h=()=>{tgt.removeEventListener('click',h,true);if(TOUR)setTimeout(()=>stepTour(TOUR.i+1),300)};tgt.addEventListener('click',h,true);}
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tour]');if(!b||!TOUR)return;e.stopPropagation();const a=b.dataset.tour;if(a==='next')stepTour(TOUR.i+1);else if(a==='prev')stepTour(TOUR.i-1);else endTour(false);},true);
document.addEventListener('keydown',e=>{if(!TOUR)return;if(e.key==='Escape'){e.preventDefault();endTour(false)}else if(e.key==='ArrowRight'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))stepTour(TOUR.i+1);else if(e.key==='ArrowLeft'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))stepTour(TOUR.i-1);});
let tRaf=0;const tRedraw=()=>{if(!TOUR)return;cancelAnimationFrame(tRaf);tRaf=requestAnimationFrame(()=>{const s=TOURS[TOUR.name].steps[TOUR.i];drawTour(s.center?null:visibleEl(s.sel))})};
addEventListener('resize',tRedraw);document.addEventListener('scroll',tRedraw,true);
/* Carte « Nouveau dans cette version » */
function showNewsCard(){const el=document.getElementById('newscard');if(!el)return;const N=TOURS.nouveautes;el.hidden=false;
  el.innerHTML=`<div class="nc-h"><span class="chip c-new">Nouveau</span><b>Dans la version ${N.ver}</b><button class="btn btn-ghost btn-sm btn-icon" data-nc="close" aria-label="Fermer" title="Fermer">${ic('x',16)}</button></div><p>${esc(N.intro)}</p><div class="nc-act"><button class="btn btn-ghost btn-sm" data-nc="later">Plus tard</button><button class="btn btn-pri btn-sm" data-nc="go">Voir en ${N.steps.length} étapes</button></div>`;}
function closeNewsCard(){const el=document.getElementById('newscard');if(el){el.hidden=true;el.innerHTML='';}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-nc]');if(!b)return;const a=b.dataset.nc;if(a==='go')startTour('nouveautes');else{closeNewsCard();if(a==='close')tSet('sp-news-seen',TOURS.nouveautes.ver);}});
/* « Guide et nouveautés » dans le menu de l'app */
function showGuideCard(){const el=document.getElementById('newscard');if(!el)return;el.hidden=false;
  el.innerHTML=`<div class="nc-h">${ic('book',18)}<b>Guide et nouveautés</b><button class="btn btn-ghost btn-sm btn-icon" data-nc="close" aria-label="Fermer" title="Fermer">${ic('x',16)}</button></div>
  <button class="vitem gitem2" data-gstart="bienvenue"><span class="vv">${ic('sparkle',18)}</span><span class="vt"><b>Visite de l’app</b><span class="muted">Environ une minute</span></span></button>
  <button class="vitem gitem2" data-gstart="nouveautes"><span class="vv">${ic('star',18)}</span><span class="vt"><b>Ce qui est nouveau</b><span class="muted">${esc(TOURS.nouveautes.intro)}</span></span></button>
  <button class="vitem gitem2" data-gopen=""><span class="vv">${ic('users',18)}</span><span class="vt"><b>Guides pour vos clients</b><span class="muted">Boîtier, capteurs, pile, appairage et questions fréquentes, à envoyer au client</span></span></button>`;}
document.addEventListener('click',e=>{
  if(e.target.closest('[data-guide]')){e.preventDefault();showGuideCard();document.getElementById('side').classList.remove('open');return;}
  const g=e.target.closest('[data-gstart]');if(g){startTour(g.dataset.gstart);return;}
});
function tourBoot(){
  if(new URLSearchParams(location.search).has('noguide'))return;
  setTimeout(()=>{if(!tKey('sp-tour-done'))startTour('bienvenue');else if(tKey('sp-news-seen')!==TOURS.nouveautes.ver)showNewsCard();},700);
}


/* ======================= Double vue : arborescence Seanapps Pro avant / après, reliée à l'app ======================= */
const APP_VERSION='v58';
const VERSIONS_FALLBACK=[
  {v:'v25',date:'2026-11-16',t:'Données réelles sur 4 bateaux : r2 mis à jour et 3 nouveaux boîtiers (3323302856, 3323303145, 3323305673), courbes tirées de 6 mois d’historique (un relevé par jour, puis par heure sur la dernière semaine), date des valeurs anciennes'},
  {v:'v24',date:'2026-11-16',t:'Bouton « Donner un avis » en bas à droite : capture de l’écran, zone à entourer, commentaire, page / profil / version joints ; liste « Avis » hors application avec export'},
  {v:'v23',date:'2026-11-16',t:'Bateaux comme les maquettes : tableau Nom / Client / Statut avec notifications, aperçu latéral (notifications, dernière mise à jour, dernier document, action selon le statut), fiche à onglets Information / Activités / Insight'},
  {v:'v22',date:'2026-11-13',t:'Recherche universelle qui emmène à l’endroit demandé : « batterie Princess 2 » ouvre la courbe, « inspections Test Boat » la section de la fiche, « écrire à Jane Doe » la conversation ; Entrée va au meilleur résultat'},
  {v:'v21',date:'2026-11-13',t:'Messages comme dans l’app (recherche, nouvelle conversation, bateau et propriétaire en tête, pièce jointe) avec le délai de réponse : moyenne, conversations en attente, « répondu en » sous chaque réponse'},
  {v:'v20',date:'2026-11-13',t:'Bouton ⓘ à côté de chaque famille (Système, Énergie, Sécurité, Environnement, Usage) : guide de la famille avec une recherche dans les 169 capteurs'},
  {v:'v19',date:'2026-11-13',t:'Éléments « À faire » et alertes au style du Design System : cartes bordées sans bande de couleur, badge d’état unique, boutons en bas à droite'},
  {v:'v18',date:'2026-11-13',t:'Fiche bateau alignée sur l’app : Localisation, Équipement, Capteurs, Notifications (marquer comme lu), Inspections, Historique et Documents repliables, Activités, barre propriétaire en bas ; fiche pour les bateaux aux données réelles'},
  {v:'v17',date:'2026-11-13',t:'Boutons cohérents avec le Design System : 5 types (un seul bouton plein par zone), 4 tailles selon le contexte, libellés en verbe à l’infinitif, icônes seules avec infobulle'},
  {v:'v16',date:'2026-11-13',t:'Le parc en cartes (une par bateau) ; la page détail d’un bateau revient aux lignes avec pastilles'},
  {v:'v15',date:'2026-11-13',t:'Capteurs en cartes : le parc (une carte par bateau) et la page détail d’un bateau (une carte par capteur, Voir la courbe / Croiser)'},
  {v:'v14',date:'2026-11-13',t:'Capteurs d’un bateau : résumé et journal de bord en tête, puis 5 familles (Système, Énergie, Sécurité, Environnement, Usage) ; toucher un capteur affiche sa courbe, plusieurs de la même famille se croisent'},
  {v:'v13',date:'2026-11-12',t:'Page Bateaux allégée : la liste ou la fiche, une seule à la fois, avec « À faire » en tête'},
  {v:'v12',date:'2026-11-12',t:'Profil fixé à la connexion (choix hors application), le directeur voit toutes les vues'},
  {v:'v11',date:'2026-11-12',t:'Guides : visite de bienvenue et nouveautés, écran assombri sauf la fonctionnalité montrée'},
  {v:'v10',date:'2026-11-12',t:'Déclaration de stock : bateaux à régulariser, mise en service en un clic'},
  {v:'v9',date:'2026-11-12',t:'Nouvelle vue du bateau : silhouette avec pastilles et liste des zones'},
  {v:'v8',date:'2026-11-12',t:'Toutes les icônes reprises de la bibliothèque Seanapps (bouton ⓘ compris)'},
  {v:'v7',date:'2026-11-12',t:'Guide des capteurs dans un bouton ⓘ, en haut de la page Capteurs'},
  {v:'v6',date:'2026-11-12',t:'Courbes : cartes comme avant, mois ou tout l’historique, vue d’ensemble qui croise les données'},
  {v:'v5',date:'2026-11-12',t:'Double vue : app + arborescence avant / après, versions'},
  {v:'v4',date:'2026-11-12',t:'Courbes : historique au mois, vues ensemble / individuelle, zoom'},
  {v:'v3',date:'2026-11-10',t:'Commercial : proposition en un clic avec message et lien produit'},
  {v:'v2',date:'2026-11-10',t:'Page Bateaux alignée sur Seanapps Pro, capteurs regroupés'},
  {v:'v1',date:'2026-11-10',t:'Premier prototype : tableau de bord par métier et capteurs'}
];
const ST={new:['Nouveau','c-new'],mod:['Modifié','c-yellow'],same:['Inchangé','c-grey'],gone:['N’existait pas','c-grey'],chg:['Change','c-yellow']};
const APRES=[
  {id:'search',n:1,t:'Recherche universelle',st:'new',k:['*search'],go:{focus:true},why:'169 capteurs aux noms techniques, en plusieurs langues, et une flotte qui grandit : sans recherche, on ne retrouve rien.',gain:'Un capteur, un bateau, un client ou un écran en 2 secondes, avec des recherches conseillées par métier.',bm:'Hors benchmark : besoin d’usage'},
  {id:'dash',n:2,t:'Tableau de bord',st:'mod',k:['dashboard'],go:{hash:'dashboard'},why:'Avant, un seul tableau pour tout le monde, avec des chiffres sans action à faire.',gain:'Chaque métier ouvre l’app sur ses 4 sujets du jour. Moins de bruit, plus de tâches traitées à temps.',bm:'N° 4 Ma journée · n° 11 Santé du compte',
    kids:[{dec:'Quel métier ?'},
      {id:'v-dir',t:'Vue Directeur',e:'directeur',st:'new',k:['dashboard:directeur'],go:{hash:'dashboard',role:'directeur'},why:'Le directeur veut l’état de la concession, pas le détail de chaque alerte.',gain:'Une vue d’ensemble en 4 cases : journée, parc, alertes, ventes et statut.',bm:'N° 1 Statut · n° 7 Tout est traité · n° 11 Santé du compte',chips:[['jour','Ma journée'],['parc','État du parc'],['alertes','Alertes capteurs'],['perf','Ventes et statut']]},
      {id:'v-com',t:'Vue Commercial',e:'commercial',st:'new',k:['dashboard:commercial'],go:{hash:'dashboard',role:'commercial'},why:'Les capteurs repèrent des besoins (batterie usée, capteur manquant) que personne ne transformait en vente.',gain:'Des ventes de capteurs et de services repérées automatiquement, avec le client à contacter.',bm:'Hors benchmark : levier de chiffre d’affaires',chips:[['opp','Ventes à proposer'],['ventes','Capteurs vendus'],['equip','Capteurs à poser'],['cat','Catalogue']]},
      {id:'v-tec',t:'Vue Technicien',e:'technicien',st:'new',k:['dashboard:technicien'],go:{hash:'dashboard',role:'technicien'},why:'Les alertes arrivaient dans les notifications, sans priorité ni diagnostic.',gain:'Les alertes classées par gravité, le diagnostic à distance et les boîtiers à vérifier : moins de déplacements inutiles.',bm:'N° 4 Ma journée · n° 11 Santé du compte',chips:[['alertes','Alertes ouvertes'],['diag','Diagnostic batterie'],['boitiers','Boîtiers hors ligne'],['mes','Mises en service']]},
      {id:'v-ate',t:'Vue Atelier',e:'atelier',st:'new',k:['dashboard:atelier'],go:{hash:'dashboard',role:'atelier'},why:'Les révisions se planifiaient de mémoire, sans les heures moteur réelles.',gain:'Les révisions prévues à partir des heures moteur, la charge de l’atelier par semaine et les pièces à commander.',bm:'Suit la saison nautique',chips:[['rev','Révisions'],['charge','Charge atelier'],['plan','Planning'],['pieces','Pièces']]},
      {id:'bilan',t:'Bilan du lundi',e:'chaque lundi, par e-mail',st:'new',k:['bilan'],go:{hash:'bilan'},why:'Les concessions qui n’ouvrent pas l’app tous les jours ratent les échéances.',gain:'Un e-mail court avec un lien direct vers chaque tâche : la concession revient agir.',bm:'N° 8 Bilan hebdomadaire'}]},
  {id:'cap',n:3,t:'Capteurs',st:'new',k:['capteurs'],go:{hash:'capteurs',capBoat:null,dev:null},why:'L’app Pro n’avait pas d’écran pour les capteurs : les 169 valeurs étaient illisibles pour la plupart des métiers.',gain:'Tout le parc d’un coup d’œil. Les problèmes ressortent en couleur, avec l’action à faire pour chaque métier.',bm:'N° 11 Santé du compte, à l’échelle de la flotte',
    kids:[
      {id:'grid',t:'Grille du parc',e:'ouverture',st:'new',k:['capteurs:grid'],go:{hash:'capteurs',capBoat:null,dev:null},why:'Comparer 41 bateaux capteur par capteur était impossible.',gain:'Une ligne par bateau, une colonne par capteur : seules les alertes ressortent.',bm:'N° 11 Santé du compte'},
      {id:'zoomcap',t:'Zoom sur un capteur',e:'tap sur une colonne',st:'new',k:['capteurs:dev'],go:{hash:'capteurs',capBoat:null,dev:'battS'},why:'Savoir combien de bateaux sont concernés par un même problème.',gain:'Équipés, en alerte, sans capteur, et la répartition du parc.',bm:'N° 2 Score avec actions (sans note)'},
      {dec:'Tap sur un bateau'},
      {id:'plan',t:'Le bateau zone par zone + journal',e:'oui',st:'new',k:['capteurs:boat'],go:{hash:'capteurs',capBoat:'b2'},why:'Les noms techniques du fichier ne parlent qu’aux techniciens.',gain:'Le bateau vu de dessus, zone par zone, avec l’histoire des derniers jours : compréhensible par tous.',bm:'Hors benchmark : lisibilité'},
      {id:'courbes',t:'Capteurs par famille et courbes',e:'toucher un capteur',st:'new',k:['capteurs:boat:courbes'],go:{hash:'capteurs',capBoat:'b2'},why:'Un résumé et le journal de bord d’abord, puis les capteurs rangés en 5 familles : on trouve vite, sans tout afficher.',gain:'Système, Énergie, Sécurité, Environnement, Usage. Toucher un capteur affiche sa courbe (7 jours ou mois) ; en toucher plusieurs de la même famille permet de les croiser.',bm:'Suit la saison nautique'},
      {id:'prop',t:'Proposer un produit',e:'commercial',st:'new',k:['*prop'],go:{hash:'capteurs',role:'commercial',capBoat:null,dev:null,prop:'b4|cale'},why:'Le commercial devait rédiger chaque proposition à la main.',gain:'Un message personnalisé avec le lien du produit, prêt à envoyer en un clic.',bm:'Récompenser le travail bien fait'},
      {id:'liste',t:'Guide des 169 capteurs (bouton ⓘ)',e:'référence',st:'new',k:['*liste'],go:{hash:'capteurs',capBoat:null,dev:null,info:true},why:'Le fichier mélange langues, unités et doublons.',gain:'Chaque capteur traduit en clair, avec sa famille et les métiers qui s’en servent.',bm:'Hors benchmark'}]},
  {id:'bat',n:4,t:'Bateaux',st:'mod',k:['bateaux'],go:{hash:'bateaux'},why:'La liste ne tenait pas avec une grande flotte et la mise en service était éclatée entre plusieurs écrans.',gain:'Même mise en page qu’aujourd’hui, mais des filtres, des pages et une checklist qui évite les oublis.',bm:'N° 3 Checklist de démarrage',
    kids:[
      {id:'blist',t:'La liste ou la fiche, une à la fois',e:'optimisé',st:'mod',k:['bateaux:fiche'],go:{hash:'bateaux',sel:'b2',bfOpen:true},why:'Liste et fiche en deux colonnes de blocs : trois panneaux côte à côte, trop d’informations d’un coup.',gain:'À l’ouverture, seulement la liste, avec ce qui est à faire sur chaque bateau. Un bateau ouvert prend tout l’écran : « À faire » d’abord, le reste se déplie à la demande.',bm:'Hors benchmark'},
      {id:'check',t:'Checklist de mise en service',e:'bateau en mise en service',st:'new',k:['bateaux:mes'],go:{hash:'bateaux',sel:'b1'},why:'Réception, stock, client, boîtier, livraison : des étapes oubliées.',gain:'« 3 étapes sur 5 » sur la fiche : chaque bateau livré remonte ses données.',bm:'N° 3 Checklist de démarrage'},
      {id:'bnotif',t:'Notifications → Capteurs',e:'fiche',st:'mod',k:['*bnotif'],go:{hash:'bateaux',sel:'b2'},why:'Les alertes n’étaient pas reliées au détail du bateau.',gain:'Le nombre d’alertes sur la fiche et un lien vers les capteurs, sans doublon.',bm:'N° 11 Santé du compte'}]},
  {id:'msg',n:5,t:'Messages',st:'mod',k:['messages'],go:{hash:'messages'},why:'Une alerte capteur entraîne souvent un message du client, traité sans délai visible.',gain:'Le délai de réponse affiché, et les propositions commerciales arrivent dans la conversation du client.',bm:'N° 10 Délai de réponse'},
  {id:'conc',n:6,t:'Ma concession',st:'new',k:['concession'],go:{hash:'concession'},why:'Rien ne valorisait la concession qui fait tout à temps.',gain:'Un statut trimestriel sur 3 critères, sans classement entre concessions.',bm:'N° 1 Statut à critères'},
  {id:'stockd',n:7,t:'Déclaration de stock',st:'mod',k:['stock'],go:{hash:'stock'},why:'Des bateaux restent « en stock » ou « en commande » des années après leur livraison : l’indicateur de mise en service est faussé.',gain:'Le stock reflète la réalité, et chaque mise en service oubliée est rattrapée en un clic.',bm:'N° 1 Statut à critères (stock déclaré) · n° 3 Checklist',
    kids:[
      {id:'reg',t:'À régulariser',e:'plus de 23 mois ou statut incohérent',st:'new',k:['*reg'],go:{hash:'stock'},why:'Le concessionnaire ne pense pas à mettre à jour un bateau livré il y a longtemps.',gain:'Une liste courte, 4 réponses possibles, et une réponse groupée pour plusieurs bateaux.',bm:'N° 4 Ma journée · n° 7 Tout est traité'},
      {id:'guess',t:'Mise en service déduite des données',e:'boîtier déjà activé',st:'new',k:['*guess'],go:{hash:'stock'},why:'Un boîtier activé ou une app client connectée prouvent que le bateau navigue.',gain:'La date est préparée : le concessionnaire n’a qu’à confirmer.',bm:'Hors benchmark : donnée existante'},
      {id:'mailreg',t:'Réponse depuis le Bilan du lundi',e:'sans ouvrir l’app',st:'new',k:['*mailreg'],go:{hash:'bilan'},why:'Certaines concessions n’ouvrent pas l’app chaque semaine.',gain:'Deux boutons par bateau dans le mail : la réponse arrive préparée dans la déclaration.',bm:'N° 8 Bilan hebdomadaire'}]},
  {id:'guides',n:8,t:'Guides',st:'new',k:['*guides'],go:{hash:'dashboard',tour:'bienvenue'},why:'Une concession qui découvre l’app ou une nouveauté ne sait pas où taper.',gain:'Une visite de bienvenue à la première ouverture, puis une carte « Nouveau » à chaque version : l’écran s’assombrit sauf ce qu’on montre.',bm:'N° 3 Checklist de démarrage (premiers pas)',
    kids:[
      {id:'g-bienv',t:'Visite de bienvenue',e:'première ouverture',st:'new',k:['*g1'],go:{tour:'bienvenue'},why:'Les nouveaux utilisateurs passent à côté des fonctions utiles.',gain:'10 étapes, environ une minute, et on peut taper sur la zone éclairée pour essayer.',bm:'Hors benchmark : prise en main'},
      {id:'g-news',t:'Nouveautés de la version',e:'à chaque version',st:'new',k:['*g2'],go:{tour:'nouveautes'},why:'Les nouveautés passent inaperçues si personne ne les montre.',gain:'Une carte discrète « Nouveau dans cette version », puis un guide en quelques étapes.',bm:'Hors benchmark : adoption'}]},
  {id:'same',n:9,t:'Écrans inchangés',st:'same',k:['clients','fleet','notifications','historique','partage','services','parametres'],go:{hash:'clients'},why:'Ces écrans fonctionnent : le prototype se concentre sur ce qui manque.',gain:'Aucun changement d’habitude pour les équipes.',bm:'—',
    chipsH:[['clients','Clients'],['fleet','Fleet'],['notifications','Notifications'],['historique','Historique'],['partage','Stock partagé'],['services','Services'],['parametres','Paramètres']]}
];
const AVANT=[
  {id:'a-dash',n:1,t:'Tableau de bord',st:'chg',k:['dashboard'],go:{hash:'dashboard',role:'directeur'},why:'Un seul tableau pour tous les métiers : ventes, stock, inspections, clientèle, connectivité.',gain:'Devient 4 vues par métier, avec des cases qui se déplient.',chipsS:['Mes ventes','État des stocks','Inspections à effectuer','Clientèle','Connectivité']},
  {id:'a-bat',n:2,t:'Bateaux',st:'chg',k:['bateaux'],go:{hash:'bateaux'},why:'Liste simple et fiche : équipement, abonnements, notifications, historique, documents.',gain:'Garde sa mise en page ; gagne filtres, pages, checklist et lien vers les capteurs.',chipsS:['Liste + recherche','Équipement et diagnostics','Gestion locative','Abonnements','Notifications','Historique','Documents','Préparer la mise en service']},
  {id:'a-cli',n:3,t:'Clients',st:'same',k:['clients'],go:{hash:'clients'},why:'Liste des propriétaires rattachés.',gain:'Inchangé.'},
  {id:'a-msg',n:4,t:'Messages',st:'chg',k:['messages'],go:{hash:'messages'},why:'Conversations avec les propriétaires.',gain:'Ajoute le délai de réponse et les propositions avec lien produit.'},
  {id:'a-fleet',n:5,t:'Fleet · Notifications',st:'same',k:['fleet','notifications'],go:{hash:'notifications'},why:'Gestion locative et alertes reçues.',gain:'Inchangé. Les alertes capteurs ont en plus leur propre écran.'},
  {id:'a-stock',n:6,t:'Stock',st:'chg',k:['stock','historique','partage'],go:{hash:'stock'},why:'Déclaration mensuelle : bateaux à confirmer et confirmés. Les bateaux livrés depuis longtemps restent « en stock ».',gain:'La déclaration gagne « À régulariser », avec la mise en service déduite des données.',chipsS:['Déclaration','Historique','Stock partagé']},
  {id:'a-cpt',n:7,t:'Compte',st:'chg',k:['services','parametres','concession'],go:{hash:'services'},why:'Services et paramètres.',gain:'Ajoute « Ma concession » et son statut.',chipsS:['Services','Paramètres']},
  {id:'a-none',t:'Ce qui n’existait pas',st:'gone',ghost:true,k:['capteurs','*search'],go:{hash:'capteurs',capBoat:null,dev:null},why:'Pas d’écran capteurs, pas de recherche globale, pas de statut concession ni de bilan.',gain:'Tout cela arrive dans la version « Après ».',chipsS:['Écran Capteurs','Recherche universelle','Statut concession','Bilan du lundi']}
];
S.tree={mode:'apres',sel:'dash'};
S.layout=(()=>{try{return localStorage.getItem('sp-layout')||(innerWidth<900?'app':'both')}catch(e){return innerWidth<900?'app':'both'}})();
function curKey(){const r=route();
  if(r==='dashboard')return `dashboard:${S.role}:${S.dtab[S.role]||''}`;
  if(r==='capteurs')return S.capBoat?('capteurs:boat'+(S.acc.courbes?':courbes':'')):(S.dev?'capteurs:dev':'capteurs:grid');
  if(r==='bateaux')return 'bateaux:'+(sel().steps?'mes':'fiche');
  return r;}
const isOn=n=>{const c=curKey();return (n.k||[]).some(k=>!k.startsWith('*')&&(c===k||c.startsWith(k+':')))};
function allNodes(L){const o=[];L.forEach(n=>{if(n.id)o.push(n);(n.kids||[]).forEach(k=>{if(k.id)o.push(k)})});return o}
function nodeHTML(n,main,ro){
  if(n.dec)return `<div class="tdec"><span>${esc(n.dec)}</span></div>`;
  const s=ST[n.st];
  if(ro){const ch=[...(n.chips||[]).map(c=>c[1]),...(n.chipsH||[]).map(c=>c[1]),...(n.chipsS||[])];
    return `<div class="tnode ro ${main?'main':''} ${n.ghost?'ghost':''}">${n.n?`<span class="tn">${n.n}</span>`:''}<div class="tt"><b>${esc(n.t)}</b><span class="chip ${s[1]}">${s[0]}</span></div>${ch.length?`<div class="tchips">${ch.map(l=>`<span class="tchip static">${esc(l)}</span>`).join('')}</div>`:''}</div>`;}
  const on=isOn(n);
  return `<div class="tnode ${main?'main':''} ${n.ghost?'ghost':''} ${on?'on':''} ${S.tree.sel===n.id?'picked':''}" data-tn="${n.id}" role="button" tabindex="0" aria-pressed="${S.tree.sel===n.id}">
    ${n.n?`<span class="tn">${n.n}</span>`:''}<div class="tt"><b>${esc(n.t)}</b><span class="chip ${s[1]}">${s[0]}</span></div>
    ${n.chips?`<div class="tchips">${n.chips.map(([d,l])=>`<button class="tchip ${S.role===n.go.role&&S.dtab[n.go.role]===d&&route()==='dashboard'?'on':''}" data-tc="${n.id}|${d}">${esc(l)}</button>`).join('')}</div>`:''}
    ${n.chipsH?`<div class="tchips">${n.chipsH.map(([h,l])=>`<button class="tchip ${route()===h?'on':''}" data-th="${h}">${esc(l)}</button>`).join('')}</div>`:''}
    ${n.chipsS?`<div class="tchips">${n.chipsS.map(l=>`<span class="tchip static">${esc(l)}</span>`).join('')}</div>`:''}
  </div>`;
}
function treeHTML(L){
  const ro=L===AVANT; /* l'arborescence « Avant » se lit, elle ne se clique pas */
  return `<div class="tflow">${L.map(n=>`<div class="tsec">
    ${nodeHTML(n,true,ro)}
    ${n.kids?`<div class="tkids">${n.kids.map(k=>`<div class="tk">${k.e?`<span class="te">${esc(k.e)}</span>`:''}${nodeHTML(k,false,ro)}</div>`).join('')}</div>`:''}
  </div>`).join('')}</div>`;
}
function detailHTML(){
  const n=allNodes(APRES).concat(allNodes(AVANT)).find(x=>x.id===S.tree.sel);
  if(!n)return `<div class="tdetail muted">Tapez sur une section : l’app à gauche s’y rend et le détail s’affiche ici.</div>`;
  const av=AVANT.includes(n);
  return `<div class="tdetail"><div class="tdh"><b>${esc(n.t)}</b><span class="chip ${ST[n.st][1]}">${ST[n.st][0]}</span></div>
    <div class="tdl">${av?'Avant':'Pourquoi'}</div><p>${esc(n.why)}</p>
    <div class="tdl">${av?'Ce qui change':'Ce que ça rapporte'}</div><p class="gain">${esc(n.gain)}</p>
    ${n.bm?`<div class="tdl">Benchmark</div><p class="muted">${esc(n.bm)}</p>`:''}</div>`;
}
function renderTree(){
  const el=document.getElementById('tree');if(!el)return;
  const m=S.tree.mode;
  el.innerHTML=`<div class="th">
      <div><b>Arborescence Seanapps Pro</b><div class="muted" style="font-size:12.5px">Tapez sur une section : l’app s’y rend.</div></div>
      <div class="seg" role="group" aria-label="Version de l’arborescence">${[['avant','Avant'],['apres','Après'],['comparer','Comparer']].map(([k,l])=>`<button data-tm="${k}" aria-pressed="${m===k}">${l}</button>`).join('')}</div>
    </div>
    <div class="tlegend"><span><span class="chip c-new">Nouveau</span></span><span><span class="chip c-yellow">Modifié</span></span><span><span class="chip c-grey">Inchangé</span></span><span class="muted">Contour bleu : écran affiché dans l’app</span></div>
    ${detailHTML()}
    <div class="tbody ${m==='comparer'?'cmp':''}">${m==='comparer'?`<div><div class="tcol">Avant</div>${treeHTML(AVANT)}</div><div><div class="tcol">Après</div>${treeHTML(APRES)}</div>`:treeHTML(m==='avant'?AVANT:APRES)}</div>`;
}
function goNode(g){
  if(!g)return;
  if(g.role){if(S.user!=='directeur'&&S.user!==g.role){S.user=g.role;try{localStorage.setItem('sp-user',g.role)}catch(_){}}S.role=g.role;try{localStorage.setItem('sp-role',g.role)}catch(_){}renderTop();}
  if(g.dtab&&g.role)S.dtab[g.role]=g.dtab;
  if('capBoat' in g)S.capBoat=g.capBoat;
  if('dev' in g)S.dev=g.dev;
  if(g.acc)Object.assign(S.acc,g.acc);
  if(g.sel){S.sel=g.sel;S.listOpen=false;}
  if(g.bfOpen!=null)S.bfOpen=g.bfOpen;
  if(S.layout==='tree')setLayout(innerWidth<900?'app':'both');
  if(g.hash){if(location.hash!=='#'+g.hash)location.hash='#'+g.hash;else render();}
  setTimeout(()=>{
    if(g.focus){const q=document.getElementById('gq');if(q)q.focus();}
    if(g.prop&&typeof openProp==='function')openProp(g.prop);
    if(g.info&&typeof openInfo==='function')openInfo();
    if(g.tour&&typeof startTour==='function')startTour(g.tour);
    if(g.scroll){const a=document.querySelector(`[data-acc="${g.scroll}"]`);if(a)a.scrollIntoView({block:'start',behavior:'smooth'});}
  },60);
}
function setLayout(l){S.layout=l;try{localStorage.setItem('sp-layout',l)}catch(_){}document.body.dataset.layout=l;renderTop();if(document.getElementById('explorer'))renderExplorer();}
function verBase(){const p=location.pathname;if(p.indexOf('/versions/v')>=0)return'../../';if(p.indexOf('/prod/')>=0)return'../';return''}
let VERS=VERSIONS_FALLBACK,verOpen=false;
fetch(verBase()+'versions.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(Array.isArray(j)&&j.length){VERS=j;renderTop();}}).catch(()=>{});
function renderTop(){
  const el=document.getElementById('topbar');if(!el)return;const b=verBase();
  el.innerHTML=`<div class="tb-l"><b>Prototype</b><span class="muted">hors application · données d’exemple${typeof BUILD!=='undefined'?` · mis à jour le ${BUILD}`:''}</span></div>
    <label class="tb-user"><select id="tbuser" aria-label="Profil connecté">${ROLES.map(r=>`<option value="${r.id}" ${S.user===r.id?'selected':''}>${PEOPLE[r.id].n} · ${r.l}</option>`).join('')}</select></label>
    <label class="tb-user"><select id="tboffer" aria-label="Offre de la concession (démo)">${[[1,'Offre : Pro'],[3,'Offre : Pro + IA']].map(([v,l])=>`<option value="${v}" ${S.offer===v?'selected':''}>${l}</option>`).join('')}</select></label>
    <div class="seg" role="group" aria-label="Affichage">${[['app','App'],['both','Les deux'],['tree','Arborescence']].map(([k,l])=>`<button data-lay="${k}" aria-pressed="${S.layout===k}">${l}</button>`).join('')}</div>
    <button class="btn btn-ghost btn-sm" data-fblist title="Avis laissés avec le bouton « Donner un avis »">${ic('msg',16)} Avis${typeof fbStore==='function'&&fbStore().length?` <span class="scount">${fbStore().length}</span>`:''}</button>
    <div class="vwrap"><button class="btn btn-out btn-sm" data-vers aria-expanded="${verOpen}">${ic('hist',16)} Versions · ${APP_VERSION}</button>
      ${verOpen?`<div class="vmenu" role="menu"><div class="muted" style="font-size:12px;padding:4px 8px 8px">Chaque version publiée reste disponible.</div>${VERS.map(v=>{const cur=v.v===APP_VERSION;const href=v.v===VERS[0].v?b+'index.html':b+'versions/'+v.v+'/index.html';
        return `<a class="vitem ${cur?'on':''}" href="${href}" role="menuitem"><span class="vv">${v.v}</span><span class="vt"><b>${esc(v.t)}</b><span class="muted">${v.date.split('-').reverse().join('/')}${v.v===VERS[0].v?' · la plus récente':''}</span></span>${cur?`<span class="chip c-new">Affichée</span>`:''}</a>`}).join('')}</div>`:''}</div>`;
}
document.addEventListener('click',e=>{
  const ly=e.target.closest('[data-lay]');if(ly){setLayout(ly.dataset.lay);return;}
  if(e.target.closest('[data-vers]')){verOpen=!verOpen;renderTop();return;}
  if(verOpen&&!e.target.closest('.vwrap')){verOpen=false;renderTop();}
  const tm=e.target.closest('[data-tm]');if(tm){S.tree.mode=tm.dataset.tm;renderTree();return;}
  const tc=e.target.closest('[data-tc]');if(tc){const [id,d]=tc.dataset.tc.split('|');const n=allNodes(APRES).find(x=>x.id===id);S.tree.sel=id;goNode({...n.go,dtab:d});renderTree();return;}
  const th=e.target.closest('[data-th]');if(th){S.tree.sel='same';goNode({hash:th.dataset.th});renderTree();return;}
  const tn=e.target.closest('[data-tn]');if(tn){const id=tn.dataset.tn;const n=allNodes(APRES).concat(allNodes(AVANT)).find(x=>x.id===id);S.tree.sel=id;goNode(n.go);renderTree();return;}
});
document.addEventListener('change',e=>{if(e.target.id==='tbuser')setUser(e.target.value);});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.dataset&&e.target.dataset.tn){e.preventDefault();e.target.click();}if(e.key==='Escape'&&verOpen){verOpen=false;renderTop();}});
/* ======================= Messages ======================= */
function vMessages(){
  S.msq=S.msq||'';const q=S.msq.trim().toLowerCase();
  const L=S.convs.filter(x=>!q||(x.name+' '+x.boat+' '+x.last).toLowerCase().includes(q));
  if(!S.convs.find(x=>x.id===S.conv))S.conv=S.convs[0].id;
  const c=S.convs.find(x=>x.id===S.conv),b=c.bid?boat(c.bid):S.boats.find(x=>x.name===c.boat);
  const waiting=S.convs.filter(x=>x.unread);
  const conv=x=>`<button class="mconv ${x.id===S.conv?'on':''}" data-conv="${x.id}">
      <span class="mc-h"><b>${esc(x.name||'-')}</b>${x.date?`<span>${esc(x.date)}</span>`:''}</span>
      <span class="mc-b">${esc(x.boat)}</span>
      <span class="mc-l">${x.last?esc(x.last):'(Aucun message)'}</span>
      ${x.unread?`<span class="sc-badge b-warn mc-w">${ic('clock',14)} En attente · ${esc(x.wait)}</span>`:''}
    </button>`;
  return `<div class="msgs msgs2">
    <div class="mleft">
      <div class="msearch"><label class="in">${ic('search',18)}<input id="msq" type="search" placeholder="Rechercher" value="${esc(S.msq)}" aria-label="Rechercher une conversation" autocomplete="off"></label>
        <button class="btn btn-pri btn-icon" data-mnew title="Nouvelle conversation" aria-label="Nouvelle conversation">${ic('msg',20)}</button></div>
      ${S.mnew?`<div class="mnew"><b>Nouvelle conversation</b><span class="muted" style="font-size:13px">Choisissez le bateau du client</span><select id="mnewb" class="bsel">${S.boats.filter(x=>!S.convs.find(c=>c.boat===x.name)).map(x=>`<option value="${x.id}">${esc(x.name)} · ${esc(x.owner)}</option>`).join('')}</select>
        <div class="ti-a"><button class="btn btn-ghost btn-sm" data-mnew>Annuler</button><button class="btn btn-out btn-sm" data-mcreate>Créer la conversation</button></div></div>`:''}
      <div class="mrt">
        <div class="mrt-h"><span class="muted">Votre délai de réponse moyen</span>${NEW}</div>
        <div class="mrt-v"><b>2 h 10</b><span class="muted">objectif réseau : moins de 4 h</span></div>
        <div class="mrt-bar"><i style="width:${Math.round(130/240*100)}%"></i></div>
        ${waiting.length?`<div class="mrt-w">${ic('clock',14)} ${waiting.length} conversation${waiting.length>1?'s':''} en attente de réponse</div>`:''}
        <label class="mrt-t"><span class="toggle" id="ownTog" role="switch" tabindex="0" aria-checked="${S.showOwners}" aria-label="Afficher le délai aux propriétaires"></span><span>Afficher « Répond en 2 h en moyenne » aux propriétaires</span></label>
      </div>
      <div class="mlist" id="mlist">${L.map(conv).join('')||'<div class="muted" style="padding:12px">Aucune conversation ne correspond.</div>'}</div>
    </div>
    <div class="mright">
      <div class="mhead">
        <a class="mh-boat" href="#bateaux" data-go-boat="${b?b.id:''}" title="Voir la fiche bateau"><span class="fh2-ic">${ic('boat',20)}</span><b>${esc(c.boat)}</b>${b?`<span class="chip ${b.status==='Vendu'?'c-green':'c-yellow'}">${b.status}</span>`:''}</a>
        <div class="mh-own">${ic('user',18)}<span>${esc(c.name||'-')}</span><button class="btn btn-pri btn-icon" title="Envoyer un e-mail au client" aria-label="Envoyer un e-mail au client">${ic('mail',18)}</button><button class="btn btn-pri btn-icon" data-call="${b?b.id:''}|" title="Appeler le client" aria-label="Appeler le client">${ic('phone',18)}</button></div>
      </div>
      ${c.unread?`<div class="mwait">${ic('clock',16)}<span>Reçu il y a ${esc(c.wait)} : au-delà de votre moyenne (2 h 10). Une réponse rapide rassure le propriétaire.</span></div>`:''}
      <div class="bubbles" id="bubbles">${c.msgs.length?c.msgs.map(m=>`<div class="bub ${m.me?'me':''}">${linkify(m.t)}<small>${m.h}${m.me&&m.rt?` · répondu en ${m.rt}`:''}</small></div>`).join(''):'<div class="mempty">(Aucun message)</div>'}</div>
      ${S.mdraft&&S.mdraft.c===c.id?`<div class="mdraft">${ic('edit',16)}<span>Message prérempli depuis l’alerte « ${esc(S.mdraft.from)} ». Modifiez-le si besoin, puis envoyez.</span></div>`:''}
      <form class="composer mcomp" id="compose">
        <button type="button" class="btn btn-ghost btn-icon mplus" data-mattach title="Joindre un fichier" aria-label="Joindre un fichier">${ic('clip',18)}</button>
        <label for="reply" class="muted" style="position:absolute;left:-9999px">Votre message</label>
        <textarea id="reply" rows="${S.mdraft&&S.mdraft.c===c.id?4:1}" placeholder="Tapez votre message">${S.mdraft&&S.mdraft.c===c.id?esc(S.mdraft.t):c.unread&&c.id==='c1'?'Bonjour Jean, c’est souvent la batterie de service quand le bateau reste au port. Je regarde les données du boîtier et je vous rappelle avant midi.':''}</textarea>
        <button class="btn btn-pri btn-icon" type="submit" title="Envoyer" aria-label="Envoyer">${ic('send',18)}</button>
      </form>
    </div>
  </div>`;
}
document.addEventListener('input',e=>{if(e.target.id==='msq'){S.msq=e.target.value;const pos=e.target.selectionStart;render();const i=document.getElementById('msq');if(i){i.focus();i.setSelectionRange(pos,pos)}}});
document.addEventListener('click',e=>{
  if(e.target.closest('[data-mnew]')){S.mnew=!S.mnew;render();return;}
  if(e.target.closest('[data-mcreate]')){const sel=document.getElementById('mnewb');if(!sel||!sel.value)return;const bt=boat(sel.value);const c={id:'n'+Date.now(),name:bt.owner,boat:bt.name,bid:bt.id,last:'',ago:'',date:'',msgs:[]};S.convs.unshift(c);S.conv=c.id;S.mnew=false;render();const r=document.getElementById('reply');if(r)r.focus();return;}
  if(e.target.closest('[data-mattach]')){toast('Pièce jointe : à brancher sur l’app');return;}
});
document.addEventListener('keydown',e=>{if(e.target.id==='reply'&&e.key==='Enter'&&!e.shiftKey){e.preventDefault();document.getElementById('compose').requestSubmit();}});

/* ======================= Ma concession ======================= */
function vConcession(){
  const cr=statusCrit();
  const ok=cr.filter(c=>c.v>=c.seuil).length;
  const all=ok===3;
  return `
  <div class="top"><div class="h1">Ma concession</div>${NEW}</div>
  <div class="wrap">
    <section class="card"><div class="card-b">
      <div class="status-hero">
        <div class="medal ${all?'get':''}">${ic('award',36,1.6)}</div>
        <div style="flex:1;min-width:220px">
          <div class="muted" style="font-size:13px;text-transform:uppercase;letter-spacing:.05em;font-weight:600">Statut « Concession Seanapps » · T4 2026</div>
          <div style="font-size:22px;font-weight:600;margin:2px 0">${all?'Vous avez le statut ce trimestre':`${ok} critère${ok>1?'s':''} sur 3 atteint${ok>1?'s':''}`}</div>
          <div class="muted">${all?'Il sera affiché sur votre fiche dans l’app propriétaire à partir du 1er janvier.':'Revu le 31 décembre. Il vous reste 51 jours.'}</div>
        </div>
        <a class="btn btn-out" href="#dashboard">Voir ce qu’il reste à faire</a>
      </div>
      <div style="margin-top:14px">${cr.map(c=>`
        <div class="crit">
          <span class="ci ${c.v>=c.seuil?'ok':'no'}">${ic(c.v>=c.seuil?'check':'clock',16,2.2)}</span>
          <div><b style="font-weight:500">${c.k}</b><div class="muted" style="font-size:12.5px">${c.why}</div></div>
          <span style="font-variant-numeric:tabular-nums;font-weight:600">${c.v} % <span class="muted" style="font-weight:400">/ ${c.seuil} %</span></span>
          <div class="mbar"><i style="width:${c.v}%;background:${c.v>=c.seuil?'var(--green)':'var(--orange)'}"></i><u style="left:${c.seuil}%"></u></div>
        </div>`).join('')}</div>
    </div></section>
    <div class="grid g2">
      <section class="card"><div class="card-h"><h3>Ce que le statut apporte</h3><span class="chip c-grey" style="margin-left:auto">À définir avec Bénéteau</span></div>
        <div class="card-b">
          <div class="perk"><span class="pi">${ic('star',16)}</span><div><b style="font-weight:500">Badge sur la fiche concession</b><div class="muted" style="font-size:13px">Visible par les propriétaires dans l’app Seanapps.</div></div></div>
          <div class="perk"><span class="pi">${ic('zap',16)}</span><div><b style="font-weight:500">Support prioritaire</b><div class="muted" style="font-size:13px">Réponse de l’équipe Seanapps en moins de 24 h.</div></div></div>
          <div class="perk"><span class="pi">${ic('target',16)}</span><div><b style="font-weight:500">Mise en avant dans le réseau</b><div class="muted" style="font-size:13px">Concession recommandée aux nouveaux propriétaires de la région.</div></div></div>
        </div></section>
      <section class="card"><div class="card-h"><h3>Comment ça marche</h3></div>
        <div class="card-b" style="color:var(--ink-2);display:flex;flex-direction:column;gap:8px">
          <div>Le statut est revu chaque trimestre sur 3 critères. Il n’y a ni points ni classement entre concessions.</div>
          <div>Une absence ou un trimestre creux ne fait pas perdre le statut tout de suite : il est gardé un trimestre de plus.</div>
          <div class="muted" style="font-size:12.5px">Inspiré d’Airbnb Superhost et d’Etsy Star Seller.</div>
        </div></section>
    </div>
  </div>`;
}

/* ======================= Bilan du lundi ======================= */
function vBilan(){
  const h=health();
  return `
  <div class="top"><a class="btn btn-ghost btn-sm" href="#dashboard">${ic('back',16)} Tableau de bord</a><span class="muted">Aperçu de l’e-mail envoyé chaque lundi à 8 h</span>${NEW}</div>
  <div class="wrap">
    <article class="mail">
      <div class="mh"><span><b style="color:var(--ink)">Seanapps Pro</b> · Lundi 9 novembre, 08:00</span><span>Objet : Votre semaine · 11 tâches traitées, 3 à venir</span></div>
      <div class="mb">
        <div class="logo" style="padding:0;font-size:22px"><span class="p">Pro.</span><span class="s">seanapps</span></div>
        <div><div class="muted" style="font-size:13px">Semaine du 2 au 8 novembre</div><h2>Bonne semaine passée, Laurine.</h2></div>
        <div class="mrow">
          <div class="mstat"><b>6</b><span>inspections faites</span></div>
          <div class="mstat"><b>3</b><span>bateaux déclarés en stock</span></div>
          <div class="mstat"><b>2 h 10</b><span>délai de réponse moyen</span></div>
        </div>
        <div>
          <b>Cette semaine</b>
          <div class="mlist">
            <a href="#bateaux" data-go-boat="b3"><span>Contrôle à 1 an · Test Boat (en retard)</span><span>Faire →</span></a>
            <a href="#stock"><span>Déclarer le stock de novembre</span><span>Déclarer →</span></a>
            <a href="#bateaux" data-go-boat="b1"><span>Activer le boîtier · Princess 3</span><span>Activer →</span></a>
          </div>
        </div>
        ${regLeft().length?`<div><b>À régulariser : répondez directement depuis ce mail</b><div class="muted" style="font-size:13px;margin:2px 0 8px">Ces bateaux sont en stock depuis longtemps ou ont un statut qui se contredit.</div>
          <div class="mreg">${regLeft().slice(0,3).map(r=>`<div class="mregrow"><div><b>${esc(r.name)}</b><div class="muted" style="font-size:12.5px">${esc(r.reasons[0])}</div></div><div class="mregbtn"><a href="#stock" data-rmail="${r.id}|livre">${r.guess?'Confirmer la mise en service':'Livré au client'}</a><a href="#stock" data-rmail="${r.id}|stock">Toujours en stock</a></div></div>`).join('')}</div>
          ${regLeft().length>3?`<a href="#stock" class="btn btn-ghost btn-sm">Voir les ${regLeft().length} bateaux à régulariser</a>`:''}</div>`:''}
        <div class="health ${h.ok?'ok':'warn'}"><div class="ico">${ic(h.ok?'check':'pulse',20,2.2)}</div><div><b>${h.ok?'Parc en bonne santé':'Parc à surveiller'}</b><span style="font-size:13px">Statut « Concession Seanapps » : ${statusCrit().filter(c=>c.v>=c.seuil).length} critères sur 3 atteints ce trimestre.</span></div></div>
        <a class="btn btn-pri btn-lg" href="#dashboard">Ouvrir Seanapps Pro</a>
        <div class="muted" style="font-size:12px">Vous recevez ce bilan car vous êtes administrateur de la concession. Vous pouvez le désactiver dans Paramètres › Notifications.</div>
      </div>
    </article>
  </div>`;
}
/* ======================= Avis sur l'écran : bouton en bas à droite, capture + zone + commentaire ======================= */
const FB={open:false,img:null,w:0,h:0,rect:null,busy:false,list:false,zoom:null};
const HTI='https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js';
function fbLoad(){return window.htmlToImage?Promise.resolve():new Promise((ok,ko)=>{const s=document.createElement('script');s.src=HTI;s.onload=ok;s.onerror=ko;document.head.appendChild(s);});}
function fbStore(){try{return JSON.parse(localStorage.getItem('sp-feedback')||'[]')}catch(e){return[]}}
function fbSave(L){try{localStorage.setItem('sp-feedback',JSON.stringify(L));return true}catch(e){return false}}
const PAGEN={dashboard:'Tableau de bord',capteurs:'Capteurs',bateaux:'Bateaux',messages:'Messages',concession:'Ma concession',bilan:'Bilan du lundi',stock:'Déclaration de stock',clients:'Clients',fleet:'Fleet',notifications:'Notifications',historique:'Historique',partage:'Stock partagé',services:'Services',parametres:'Paramètres'};
function fbContext(){const r=route();let where=PAGEN[r]||r;
  if(r==='capteurs'&&S.capBoat){const b=boat(S.capBoat);if(b)where+=' › '+b.name;}
  if(r==='bateaux'&&S.sel){const b=sel();if(b)where+=' › '+b.name+(S.listOpen?' (liste)':' (fiche'+(S.btab&&S.btab!=='info'?' · '+S.btab:'')+')');}
  if(r==='messages'){const c=S.convs.find(x=>x.id===S.conv);if(c)where+=' › '+c.name;}
  return {page:'#'+r,where,role:roleOf(S.role).l,user:PEOPLE[S.user]?PEOPLE[S.user].n:S.user,version:APP_VERSION};}
function fbBtn(){if(document.getElementById('fbbtn'))return;const host=document.querySelector('.dual-app')||document.body;
  const b=document.createElement('button');b.id='fbbtn';b.className='btn btn-pri fbbtn';b.setAttribute('aria-label','Donner un avis sur cet écran');b.title='Donner un avis sur cet écran';
  b.innerHTML=ic('msg',18)+'<span>Donner un avis</span>';host.appendChild(b);}
async function fbOpen(){
  if(FB.busy)return;FB.busy=true;const btn=document.getElementById('fbbtn');if(btn)btn.classList.add('wait');
  FB.ctx=fbContext();FB.rect=null;FB.img=null;
  try{await fbLoad();
    const node=document.querySelector('.dual-app'),main=document.getElementById('main'),view=document.getElementById('view');
    const st=main?main.scrollTop:0;if(view&&st){view.style.marginTop=(-st)+'px';main.scrollTop=0;}
    try{FB.img=await htmlToImage.toJpeg(node,{quality:.82,pixelRatio:1,backgroundColor:'#f3f4f8',cacheBust:true,filter:n=>!(n.id==='fbbtn'||n.id==='toast'||(n.classList&&n.classList.contains('gres')))});}
    finally{if(view&&st){view.style.marginTop='';main.scrollTop=st;}}
    FB.w=node.clientWidth;FB.h=node.clientHeight;
  }catch(e){FB.img=null;}
  FB.busy=false;if(btn)btn.classList.remove('wait');FB.open=true;fbRender();
  setTimeout(()=>{const t=document.getElementById('fbtext');if(t)t.focus()},40);
}
function fbClose(){FB.open=false;fbRender();const b=document.getElementById('fbbtn');if(b)b.focus({preventScroll:true});}
function fbRender(){
  let el=document.getElementById('fbd');if(!el){el=document.createElement('div');el.id='fbd';document.body.appendChild(el);}
  if(!FB.open&&!FB.list){el.innerHTML='';el.hidden=true;return;}
  el.hidden=false;
  if(FB.list){el.innerHTML=fbListHTML();return;}
  const c=FB.ctx,r=FB.rect;
  el.innerHTML=`<div class="fb-scrim" data-fbclose></div>
  <div class="fb-dlg" role="dialog" aria-modal="true" aria-labelledby="fbt">
    <div class="fb-h"><div><h3 id="fbt">Proposer un ajustement</h3><div class="muted">Tracez un rectangle sur la capture pour cibler la zone concernée (sinon tout l’écran est joint).</div></div><button class="btn btn-ghost btn-icon" data-fbclose title="Fermer sans envoyer" aria-label="Fermer sans envoyer">${ic('x',18)}</button></div>
    <div class="fb-b">
      <div class="fb-shot">
        ${FB.img?`<div class="fb-img" id="fbimg"><img src="${FB.img}" alt="Capture de l’écran ${esc(c.where)}" draggable="false">${r?`<div class="fb-rect" style="left:${r.x*100}%;top:${r.y*100}%;width:${r.w*100}%;height:${r.h*100}%"></div>`:''}</div>`
          :`<div class="fb-noimg">${ic('info',18)} La capture n’a pas pu être faite. Votre commentaire sera envoyé avec la page et le profil.</div>`}
        <div class="fb-cap">${FB.img?(r?`<span>Zone ciblée</span><button class="btn btn-ghost btn-xs" data-fbclear>Effacer la zone</button>`:'<span>Tout l’écran sera joint</span>'):''}</div>
      </div>
      <div class="fb-form">
        <label for="fbtext" class="fb-lbl">Votre remarque</label>
        <textarea id="fbtext" placeholder="Quel ajustement proposez-vous ? Ex. « Agrandir ce bouton », « Ce libellé n’est pas clair », « Il manque la date du dernier envoi »…"></textarea>
        <div class="fb-err" id="fberr" hidden>${ic('alert',14)} Écrivez votre remarque avant d’envoyer.</div>
        <label class="fb-chk"><input type="checkbox" id="fbimgon" ${FB.img?'checked':'disabled'}> Joindre la capture d’écran</label>
        <div class="fb-ctx"><span><span class="muted">Page :</span> ${esc(c.where)}</span><span><span class="muted">Profil :</span> ${esc(c.user)} · ${esc(c.role)}</span><span><span class="muted">Version :</span> ${esc(c.version)}</span></div>
        <div class="fb-f"><button class="btn btn-ghost" data-fbclose>Annuler</button><button class="btn btn-pri" data-fbsend>${ic('send',16)} Envoyer</button></div>
      </div>
    </div>
  </div>`;
  fbBindDraw();
}
function fbBindDraw(){const box=document.getElementById('fbimg');if(!box)return;let st=null,tmp=null;
  const pos=e=>{const R=box.getBoundingClientRect();return [Math.min(1,Math.max(0,(e.clientX-R.left)/R.width)),Math.min(1,Math.max(0,(e.clientY-R.top)/R.height))]};
  box.addEventListener('pointerdown',e=>{if(e.button)return;e.preventDefault();st=pos(e);box.setPointerCapture(e.pointerId);box.querySelectorAll('.fb-rect').forEach(x=>x.remove());tmp=document.createElement('div');tmp.className='fb-rect';box.appendChild(tmp);});
  box.addEventListener('pointermove',e=>{if(!st)return;const p=pos(e),x=Math.min(st[0],p[0]),y=Math.min(st[1],p[1]),w=Math.abs(p[0]-st[0]),h=Math.abs(p[1]-st[1]);Object.assign(tmp.style,{left:x*100+'%',top:y*100+'%',width:w*100+'%',height:h*100+'%'});});
  box.addEventListener('pointerup',e=>{if(!st)return;const p=pos(e),x=Math.min(st[0],p[0]),y=Math.min(st[1],p[1]),w=Math.abs(p[0]-st[0]),h=Math.abs(p[1]-st[1]);st=null;
    const t=document.getElementById('fbtext').value;FB.rect=w>.02&&h>.02?{x,y,w,h}:null;fbRender();const ta=document.getElementById('fbtext');ta.value=t;ta.focus();});
}
/* image finale : réduite, zone ciblée encadrée et le reste assombri */
function fbCompose(){return new Promise(ok=>{const im=new Image();im.onload=()=>{const W=Math.min(1280,im.width),H=Math.round(im.height*W/im.width),cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');g.drawImage(im,0,0,W,H);
  const r=FB.rect;if(r){const x=r.x*W,y=r.y*H,w=r.w*W,h=r.h*H;g.fillStyle='rgba(15,23,42,.35)';g.beginPath();g.rect(0,0,W,H);g.rect(x,y,w,h);g.fill('evenodd');g.strokeStyle='#2563eb';g.lineWidth=3;g.strokeRect(x,y,w,h);}
  ok(cv.toDataURL('image/jpeg',.72));};im.src=FB.img;});}
async function fbSend(){
  const t=document.getElementById('fbtext'),txt=t.value.trim();
  if(!txt){document.getElementById('fberr').hidden=false;t.focus();return;}
  const withImg=FB.img&&document.getElementById('fbimgon').checked;
  const it={id:'f'+Date.now(),date:new Date().toISOString(),text:txt,...FB.ctx,zone:FB.rect,img:withImg?await fbCompose():null};
  const L=[it,...fbStore()];let ok=fbSave(L);if(!ok&&it.img){it.img=null;ok=fbSave(L);}
  FB.open=false;fbRender();renderTop();toast(ok?'Merci, votre avis est enregistré':'Avis gardé pour cette session (stockage plein)');
}
/* ---------- Liste des avis (pour l'équipe produit, hors application) ---------- */
function fbListHTML(){const L=fbStore();
  return `<div class="fb-scrim" data-fblclose></div>
  <aside class="fb-list" role="dialog" aria-modal="true" aria-labelledby="fblt">
    <div class="fb-h"><div><h3 id="fblt">Avis reçus <span class="muted">${L.length}</span></h3><div class="muted">Enregistrés dans ce navigateur, avec la page, le profil et la version.</div></div><button class="btn btn-ghost btn-icon" data-fblclose title="Fermer" aria-label="Fermer">${ic('x',18)}</button></div>
    <div class="fbl-b">${L.length?L.map(f=>`<article class="fbl-i">
      ${f.img?`<button class="fbl-th" data-fbzoom="${f.id}" title="Agrandir la capture" aria-label="Agrandir la capture"><img src="${f.img}" alt=""></button>`:`<div class="fbl-th none">${ic('msg',20)}</div>`}
      <div class="fbl-t"><p>${esc(f.text)}</p><div class="muted">${esc(f.where)} · ${esc(f.user)} (${esc(f.role)}) · ${esc(f.version)} · ${new Date(f.date).toLocaleString('fr-FR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}</div>
        <div class="fbl-a"><button class="btn btn-ghost btn-xs" data-fbgo="${f.id}">Aller à cet écran</button><button class="btn btn-des btn-xs" data-fbdel="${f.id}">Supprimer</button></div></div></article>`).join(''):`<div class="fempty">Aucun avis pour l’instant. Le bouton « Donner un avis » est en bas à droite de l’app.</div>`}</div>
    ${L.length?`<div class="fb-f"><button class="btn btn-des" data-fbdelall>Tout supprimer</button><button class="btn btn-pri" data-fbexport>${ic('share',16)} Télécharger les avis</button></div>`:''}
    ${FB.zoom?`<div class="fbz" data-fbzoom=""><img src="${(L.find(x=>x.id===FB.zoom)||{}).img||''}" alt="Capture agrandie"></div>`:''}
  </aside>`;}
function fbExport(){const L=fbStore();const blob=new Blob([JSON.stringify(L,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`avis-seanapps-pro-${new Date().toISOString().slice(0,10)}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);}
document.addEventListener('click',e=>{
  if(e.target.closest('#fbbtn')){fbOpen();return;}
  if(e.target.closest('[data-fbclose]')){fbClose();return;}
  if(e.target.closest('[data-fbclear]')){const t=document.getElementById('fbtext').value;FB.rect=null;fbRender();document.getElementById('fbtext').value=t;return;}
  if(e.target.closest('[data-fbsend]')){fbSend();return;}
  if(e.target.closest('[data-fblist]')){FB.list=true;FB.zoom=null;fbRender();return;}
  if(e.target.closest('[data-fblclose]')){FB.list=false;fbRender();return;}
  const z=e.target.closest('[data-fbzoom]');if(z){FB.zoom=z.dataset.fbzoom||null;fbRender();return;}
  const g=e.target.closest('[data-fbgo]');if(g){const f=fbStore().find(x=>x.id===g.dataset.fbgo);FB.list=false;fbRender();if(f)location.hash=f.page;return;}
  const d=e.target.closest('[data-fbdel]');if(d){fbSave(fbStore().filter(x=>x.id!==d.dataset.fbdel));fbRender();renderTop();return;}
  if(e.target.closest('[data-fbdelall]')){if(confirm('Supprimer tous les avis enregistrés dans ce navigateur ?')){fbSave([]);fbRender();renderTop();}return;}
  if(e.target.closest('[data-fbexport]')){fbExport();return;}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(FB.open)fbClose();else if(FB.list){FB.list=false;fbRender();}}if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&FB.open&&e.target.id==='fbtext'){e.preventDefault();fbSend();}});

/* ======================= Écrans inchangés ======================= */

function vEmpty(title){
  return `<div class="top"><div class="h1">${title}</div></div><div class="wrap"><div class="empty"><b>Écran inchangé</b><div style="margin-top:6px">Cet écran reste comme dans Seanapps Pro aujourd’hui. Le prototype se concentre sur le tableau de bord par métier et les capteurs.</div><div style="margin-top:14px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn btn-out" href="#dashboard">Tableau de bord</a><a class="btn btn-pri" href="#capteurs">Voir les capteurs</a></div></div></div>`;
}

/* ======================= Rendu + événements ======================= */
function toast(t){const el=document.getElementById('toast');el.innerHTML=ic('check',18,2.4)+t;el.classList.add('show');clearTimeout(toast._t);toast._t=setTimeout(()=>el.classList.remove('show'),2600);}
function render(){
  const r=route();
  const views={dashboard:vDashboard,capteurs:vCapteurs,bateaux:vBateaux,messages:vMessages,concession:vConcession,bilan:vBilan,stock:vStock,
    clients:()=>vEmpty('Clients'),fleet:()=>vEmpty('Fleet'),notifications:()=>vNotifs(),historique:()=>vEmpty('Historique'),partage:()=>vEmpty('Stock partagé'),services:()=>vEmpty('Services'),parametres:()=>vEmpty('Paramètres'),guides:vGuides};
  const bl=document.getElementById('blist'),bs=bl?bl.scrollTop:0;
  for(const k in CH)delete CH[k];
  hideTip();
  document.getElementById('view').innerHTML=(views[r]||vDashboard)();
  renderNav();bindCharts();if(typeof syncSearchBar==='function')syncSearchBar();if(typeof renderTree==='function')renderTree();if(document.getElementById('explorer')&&typeof renderExplorer==='function')renderExplorer();
  const nb=document.getElementById('blist');if(nb&&bs)nb.scrollTop=bs;
  document.getElementById('side').classList.remove('open');
}
function doneTask(id,msg){const t=S.tasks.find(x=>x.id===id);if(t&&!t.done){t.done=true;if(id==='t4'){S.boats.find(b=>b.id==='b1').steps[3]=true;}if(id==='t3'){S.convs[0].unread=false;}if(msg)toast(msg);}}
function checkAllDone(){if(S.tasks.every(t=>t.done))toast('Tout est traité pour aujourd’hui');}
function updateList(){const r=listRows();const b=document.getElementById('lbody');if(b)b.innerHTML=r.html;const c=document.getElementById('lcount');if(c)c.textContent=r.n;}

document.addEventListener('click',e=>{
  if(e.target.closest('.nav a[href="#capteurs"]')){S.capBoat=null;if(route()==='capteurs'){render();return;}}
  const cbt=e.target.closest('.tsel,.cmore')?null:e.target.closest('[data-capboat]');
  if(cbt&&cbt.dataset.capboat){S.capBoat=cbt.dataset.capboat;if(route()==='capteurs'){e.preventDefault();render();document.getElementById('main').scrollTop=0;}return;}
  if(e.target.closest('[data-capback]')){S.capBoat=null;render();return;}
  if(e.target.closest('[data-bfopen]')){S.bfOpen=!S.bfOpen;render();return;}
  const bp=e.target.closest('[data-bpage]');if(bp){if(bp.disabled)return;S.bpage=+bp.dataset.bpage;updateBoats();const l=document.getElementById('blist');if(l)l.scrollTop=0;return;}
  if(e.target.closest('[data-fold]')){S.ficheOpen=!S.ficheOpen;render();return;}
  const lt=e.target.closest('[data-loctog]');if(lt){const id=lt.dataset.loctog;S.loc[id]=!S.loc[id];render();toast(S.loc[id]?'Gestion locative activée : bateau disponible depuis Fleet':'Gestion locative désactivée');return;}
  if(e.target.closest('[data-bclear]')){S.bq='';S.bpage=0;render();return;}
  if(e.target.closest('[data-blist]')){S.listOpen=true;render();document.getElementById('main').scrollTop=0;return;}
  const fs=e.target.closest('[data-fsec]');if(fs){const k=fs.dataset.fsec;S.fsec[k]=!S.fsec[k];render();return;}
  const fx=e.target.closest('[data-fx]');if(fx){S.fx[fx.dataset.fx]=!S.fx[fx.dataset.fx];render();return;}
  const a=e.target.closest('[data-go-boat]');
  if(a&&a.dataset.goBoat){S.sel=a.dataset.goBoat;S.listOpen=false;S.btab='info';S.ftab=a.dataset.ftab||null;if(route()==='bateaux'){render();return;}}
  const ft=e.target.closest('[data-ftab]');
  if(ft&&!ft.dataset.goBoat&&ft.dataset.ftab){S.ftab=ft.dataset.ftab;render();return;}
  const bf=e.target.closest('[data-bf]');if(bf){S.bf=bf.dataset.bf;S.bpage=0;render();return;}
  if(e.target.closest('[data-bmore]')){S.blim+=20;updateBoats();return;}
  if(e.target.closest('[data-cmore]')){S.clim+=15;render();return;}
  if(e.target.closest('[data-alall]')){S.alAll=!S.alAll;render();return;}
  if(e.target.closest('[data-oppall]')){S.oppAll=!S.oppAll;render();return;}
  const cf=e.target.closest('[data-cf]');if(cf){S.cf=cf.dataset.cf;S.clim=15;render();return;}
  const dv=e.target.closest('[data-dev]');if(dv){const k=dv.dataset.dev;S.dev=(route()==='capteurs'&&S.dev===k)?null:(k||null);if(route()==='capteurs'){render();if(S.dev){const z=document.querySelector('.zoom');if(z)z.scrollIntoView({block:'nearest'});}}return;}
  const zn=e.target.closest('[data-zone]');if(zn){S.zone[S.capBoat||S.sel]=zn.dataset.zone;render();const f=document.querySelector(`[data-zone="${zn.dataset.zone}"]`);if(f&&f.tagName!=='BUTTON')f.focus({preventScroll:true});return;}
  const cb=e.target.closest('[data-cb]');
  if(cb&&cb.dataset.cb){S.cb=cb.dataset.cb;if(cb.tagName==='BUTTON'||route()==='capteurs'){render();document.getElementById('main').scrollTop=0;if(cb.tagName==='BUTTON')return;}}
  const ro=e.target.closest('[data-role]');
  if(ro){if(S.user!=='directeur')return;S.role=ro.dataset.role;try{localStorage.setItem('sp-role',S.role)}catch(_){}render();return;}
  const tick=e.target.closest('[data-tick]');
  if(tick){doneTask(tick.dataset.tick);render();checkAllDone();return;}
  if(e.target.closest('#resetDay')){S.tasks.forEach(t=>t.done=t.id==='t5');const b1=S.boats.find(b=>b.id==='b1');b1.steps=[true,true,true,false,false];b1.status='Mise en service';S.convs[0].unread=true;render();return;}
  if(e.target.closest('#mineTog')){S.capAll=!S.capAll;render();return;}
  const dt=e.target.closest('[data-dtab]');
  if(dt){S.dtab[S.role]=S.dtab[S.role]===dt.dataset.dtab?null:dt.dataset.dtab;render();return;}
  const ac=e.target.closest('[data-acc]');
  if(ac){const k=ac.dataset.acc;const was=S.acc[k]!==undefined?S.acc[k]:ac.dataset.def==='1';S.acc[k]=!was;render();const el=document.querySelector(`[data-acc="${k}"]`);if(el)el.focus({preventScroll:true});return;}
  const bt=e.target.closest('[data-boat]');
  if(bt){S.sel=bt.dataset.boat;S.listOpen=false;S.fsec={};render();document.getElementById('main').scrollTop=0;return;}
  const st=e.target.closest('[data-step]');
  if(st){const b=sel();if(b.steps){const i=+st.dataset.step;if(i===3&&!b.steps[3]&&b.steps[2]){b.steps[3]=true;if(b.id==='b1')doneTask('t4');toast('Boîtier activé · il remonte bien ses données');render();}else if(i===3&&!b.steps[2]){toast('Rattachez d’abord le propriétaire');}}return;}
  if(e.target.closest('#mes')){const b=sel();b.steps[4]=true;b.status='Livré';toast(`Mise en service terminée · ${b.owner} a reçu son accès`);render();checkAllDone();return;}
  if(e.target.closest('[data-insp]')){doneTask('t1','Inspection enregistrée');render();checkAllDone();return;}
  if(e.target.closest('#declare')){doneTask('t2','Stock de novembre déclaré');render();checkAllDone();return;}
  const cv=e.target.closest('[data-conv]');
  if(cv){S.conv=cv.dataset.conv;render();return;}
  if(e.target.closest('#ownTog')){S.showOwners=!S.showOwners;render();toast(S.showOwners?'Délai affiché aux propriétaires':'Délai visible seulement par vous et Bénéteau');return;}
  if(e.target.closest('#menuBtn')){document.getElementById('side').classList.toggle('open');return;}
});
document.addEventListener('keydown',e=>{
  if((e.key===' '||e.key==='Enter')&&(e.target.id==='ownTog'||e.target.id==='mineTog'||(e.target.dataset&&e.target.dataset.zone&&e.target.tagName!=='BUTTON'))){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}));}
});
document.addEventListener('submit',e=>{
  if(e.target.id!=='compose')return;
  e.preventDefault();
  const ta=document.getElementById('reply');const v=ta.value.trim();if(!v)return;
  const c=S.convs.find(x=>x.id===S.conv);
  c.msgs.push({me:true,t:v,h:'À l’instant',rt:c.unread?c.wait:null});S.mdraft=null;c.last='Vous : '+v;c.ago='à l’instant';c.date='à l’instant';
  if(c.unread){c.unread=false;if(c.id==='c1')doneTask('t3');}
  render();toast('Message envoyé');checkAllDone();
  const bb=document.getElementById('bubbles');if(bb)bb.scrollTop=bb.scrollHeight;
});
document.addEventListener('input',e=>{
  if(e.target.id==='sq'){S.q=e.target.value;updateList();return;}
  if(e.target.id!=='q')return;
  S.bq=e.target.value;S.bpage=0;updateBoats();
});
document.addEventListener('change',e=>{if(e.target.id==='sf'){S.fam=e.target.value;updateList();}if(e.target.id==='bsort'){S.bsort=e.target.value;S.bpage=0;updateBoats();}if(e.target.id==='devsel'){S.dev=e.target.value;S.cf='all';S.clim=15;render();}});
window.addEventListener('hashchange',()=>{closeSearch();render();document.getElementById('main').scrollTop=0;});
/* ======================= Emplacement au port : où trouver le bateau en cas d'alerte =======================
   Données d'exemple (port, ponton, place) en attendant le plan de port de la concession. */
I.pin='<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>';
const PORTS=['Port des Minimes · La Rochelle','Port Olona · Les Sables-d’Olonne','Port de Saint-Gilles-Croix-de-Vie'];
const PONTONS='ABCDEF';
function berth(id){let i=S.boats.findIndex(b=>b.id===id);if(i<0){i=0;for(const c of String(id))i=(i*31+c.charCodeAt(0))%997;}
  /* une place différente par bateau : port, puis ponton, puis place */
  const port=PORTS[i%PORTS.length],pi=Math.floor(i/PORTS.length)%PONTONS.length,place=1+(Math.floor(i/(PORTS.length*PONTONS.length))*7+i*5)%24;
  return {port,pi,ponton:PONTONS[pi],place,short:`Ponton ${PONTONS[pi]} · place ${place}`};}
function realState(id){if(typeof REALS==='undefined'||!REALS[id])return'off';const rows=realRows(id);rows.forEach(r=>rRow(r,false));return rows.some(r=>r.st==='crit')?'crit':rows.some(r=>r.st==='warn')?'warn':'ok';}
const anyState=id=>V[id]?boatState(id):realState(id);
/* petite ligne « où le trouver » pour les cartes et la liste */
function locLine(id,cls){const B=berth(id);if(typeof atSea==='function'&&V[id]&&atSea(id))return `<div class="loc ${cls||''}">${ic('compass',15)}<b>En mer</b><span class="muted">· place au retour : ${esc(B.short)}</span></div>`;return `<div class="loc ${cls||''}" title="${esc(B.port)}">${ic('pin',15)}<b>${esc(B.short)}</b><span class="muted">${esc(B.port.split(' · ')[0])}</span></div>`;}
/* plan du port : pontons depuis le quai, la place du bateau mise en évidence */
function berthPlan(id,st){const B=berth(id),W=420,H=170,qy=26,gap=W/(PONTONS.length+1),len=H-qy-14,slot=len/12;
  let g=`<rect x="0" y="0" width="${W}" height="${qy}" class="bp-quai"/><text x="10" y="17" class="bp-t">Quai · capitainerie</text>`;
  [...PONTONS].forEach((p,i)=>{const x=gap*(i+1);
    g+=`${PGRP_HAS(B.port,i)?`<rect x="${x-26}" y="${qy-2}" width="52" height="${len+4}" rx="6" class="bp-grp"/>`:''}<rect x="${x-3}" y="${qy}" width="6" height="${len}" class="bp-pont ${i===B.pi?'on':''}"/><text x="${x}" y="${H-2}" text-anchor="middle" class="bp-l ${i===B.pi?'on':''}">${p}</text>`;
    for(let n=1;n<=24;n++){const left=n%2===1,row=Math.ceil(n/2)-1,sx=left?x-3-16:x+3+2,sy=qy+row*slot+1;const on=i===B.pi&&n===B.place;
      g+=`<rect x="${sx}" y="${sy}" width="14" height="${slot-2}" rx="2" class="bp-slot ${on?'on st-'+st:''}"/>`;
      if(on)g+=`<circle cx="${sx+7}" cy="${sy+(slot-2)/2}" r="11" class="bp-halo st-${st}"/>`;}
  });
  return `<svg class="bplan" viewBox="0 0 ${W} ${H}" role="img" aria-label="Plan du port : ponton ${B.ponton}, place ${B.place}">${g}</svg>`;}
/* bandeau en haut de la page capteurs d'un bateau en alerte */
function berthBanner(id){const st=anyState(id);if(st!=='crit'&&st!=='warn')return'';const B=berth(id);
  return `<section class="blk berth"><div class="berth-txt"><div class="berth-k">${ic('pin',18)} ${gps(id).k==='sea'?'Le bateau est en mer · sa place au retour':'Où trouver le bateau'}</div>
    <div class="berth-big">Ponton ${B.ponton} · place ${B.place}</div><div class="muted">${esc(B.port)}</div>
    <div class="berth-hint">${st==='crit'?'Alerte : intervenir au plus vite.':'À surveiller : passer voir le bateau.'} Emplacement d’exemple.</div></div>${berthPlan(id,st)}</section>`;}

/* ======================= v26 · Identité et position du bateau (données d’exemple) ======================= */
I.pinoff='<path d="M12.75 7.09a3 3 0 0 1 2.16 2.16"/><path d="M17.07 17.07c-1.63 2.17-3.53 3.91-4.47 4.73a1 1 0 0 1-1.2 0C9.54 19.96 4 14.99 4 10a8 8 0 0 1 1.43-4.57"/><path d="m2 2 20 20"/><path d="M8.48 2.82A8 8 0 0 1 20 10c0 1.18-.31 2.38-.81 3.53"/><path d="M9.13 9.13a3 3 0 0 0 3.74 3.74"/>';
I.copy='<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>';
I.anchor='<path d="M12 22V8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/><circle cx="12" cy="5" r="3"/>';
/* modèles et numéros de coque (format HIN : pays-constructeur, série, mois, année, année-modèle) */
Object.entries({b1:'Oceanis 34.1',b2:'Antares 11',b3:'Lagoon 42',b4:'Sun Odyssey 380',b5:'First 36',b6:'Merry Fisher 1095',b7:'Lagoon 46'}).forEach(([id,m])=>{const b=S.boats.find(x=>x.id===id);if(b&&!b.model)b.model=m;});
{const LG=['Lagoon 42','Lagoon 46','Lagoon 55'];S.boats.filter(b=>/^g/.test(b.id)&&seedOf(b.id)%5===0).forEach((b,i)=>b.model=LG[i%LG.length]);}
const HIN_OK=/^[A-Z]{2}-[A-Z]{3}[0-9A-Z]{5}[A-L][0-9][0-9]{2}$/;
const mkOf=m=>/Lagoon/.test(m||'')?'CNB':/Sun Odyssey|Merry Fisher|Cap Camarat|Leader|NC /.test(m||'')?'JEA':'BEN';
S.boats.forEach(b=>{if(b.real){if(!b.model)b.model='';return;}
  if(!b.hin||!HIN_OK.test(b.hin)||b.hin.slice(3,6)!==mkOf(b.model)){const s=seedOf(b.id),y=20+s%6;b.hin=`FR-${mkOf(b.model)}${String(10000+(s*37)%89999).slice(0,5)}${'ABCDEFGHIJKL'[s%12]}${(y-1)%10}${y}`;}});
/* position : ports de la côte atlantique, en mer pour quelques-uns, refus de partage pour d’autres */
const PORTXY=[[46.1436,-1.1680],[46.5013,-1.7911],[46.6937,-1.9399]];
const GPS_OFF=new Set(['b6']);S.boats.forEach(b=>{if(/^g/.test(b.id)&&seedOf(b.id)%6===1)GPS_OFF.add(b.id);});
function gps(id){const b=S.boats.find(x=>x.id===id)||{};
  if(typeof REALS!=='undefined'&&REALS[id])return {k:'none',why:'Position non fournie par le boîtier'};
  if(!V[id])return {k:'none',why:'Pas de boîtier : position inconnue'};
  if(GPS_OFF.has(id))return {k:'off'};
  const B=berth(id),pi=PORTS.indexOf(B.port),[la,lo]=PORTXY[pi<0?0:pi],s=seedOf(id),sea=(id==='b4'||(/^g/.test(id)&&s%4===3))&&!(S.back&&S.back[id]);
  const h=sea?8+s%5:6+s%12,mn=(s*7)%60,time=S.back&&S.back[id]?`aujourd’hui à ${S.back[id]}`:`aujourd’hui à ${h} h ${String(mn).padStart(2,'0')}`;
  if(!sea)return {k:'port',lat:la+((s%7)-3)*0.0006,lon:lo+((s%5)-2)*0.0008,time,where:B.port,B};
  return {k:'sea',lat:la-0.04-(s%9)*0.012,lon:lo-0.12-(s%7)*0.03,time,where:`Au large de ${B.port.split(' · ').pop()}`,B,since:`${h-1} h ${String(mn).padStart(2,'0')}`};}
const fmtLL=(la,lo)=>`${Math.abs(la).toFixed(4).replace('.',',')}° ${la>=0?'N':'S'} · ${Math.abs(lo).toFixed(4).replace('.',',')}° ${lo>=0?'E':'O'}`;
/* picto neutre : le client a choisi de ne pas partager sa position (ce n’est pas une alerte) */
const gpsOffTag=(cls='')=>`<span class="gpsoff ${cls}">${ic('pinoff',16)}GPS non partagé par le propriétaire</span>`;
const gpsTag=id=>gps(id).k==='off'?gpsOffTag('sm'):'';
function posChip(id){const g=gps(id);
  return g.k==='port'?`<span class="chip c-grey">${ic('anchor',14)} Au port</span>`:g.k==='sea'?`<span class="chip c-blue">${ic('compass',14)} En mer</span>`:g.k==='off'?`<span class="chip c-grey">${ic('pinoff',14)} Position non partagée</span>`:'';}
/* mini-carte : côte de Vendée et de Charente-Maritime, ports, dernière position */
function miniMap(id){const g=gps(id);
  if(g.k==='off')return `<div class="mmoff">${ic('pinoff',32)}<div><b>Position non partagée par le propriétaire</b><div class="muted">Le client a choisi de ne pas partager la position GPS. Ce n’est pas une panne.</div></div></div>`;
  if(g.k==='none')return `<div class="fempty">${esc(g.why)}.</div>`;
  const W=520,H=240,X=lo=>(lo+2.80)/2.51*W,Y=la=>(46.8-la)/0.8*H,P=a=>a.map(([la,lo])=>`${X(lo).toFixed(1)},${Y(la).toFixed(1)}`).join(' ');
  const coast=[[46.85,-2.13],[46.80,-2.10],[46.75,-2.03],[46.71,-1.96],[46.69,-1.94],[46.62,-1.88],[46.52,-1.80],[46.50,-1.79],[46.45,-1.70],[46.40,-1.55],[46.35,-1.42],[46.33,-1.30],[46.30,-1.20],[46.25,-1.15],[46.18,-1.18],[46.14,-1.17],[46.08,-1.13],[45.95,-1.08]];
  const land=P(coast)+` ${W},${H} ${W},0`,re=P([[46.25,-1.56],[46.21,-1.47],[46.20,-1.36],[46.17,-1.30],[46.16,-1.24],[46.19,-1.30],[46.23,-1.42],[46.26,-1.52]]);
  const ports=PORTXY.map(([la,lo],i)=>`<circle cx="${X(lo)}" cy="${Y(la)}" r="4" class="mm-port"/><text x="${X(lo)+8}" y="${Y(la)+5}" class="mm-t">${esc(PORTS[i].split(' · ').pop().replace('Saint-Gilles-Croix-de-Vie','Saint-Gilles').replace('Les Sables-d’Olonne','Les Sables'))}</text>`).join('');
  const bx=X(g.lon),by=Y(g.lat);
  return `<figure class="mmap"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Dernière position : ${esc(g.where)}"><rect width="${W}" height="${H}" class="mm-sea"/><polygon points="${land}" class="mm-land"/><polygon points="${re}" class="mm-land"/><ellipse cx="${X(-2.35)}" cy="${Y(46.71)}" rx="9" ry="5" class="mm-land"/>${ports}
    <circle cx="${bx}" cy="${by}" r="14" class="mm-halo"/><circle cx="${bx}" cy="${by}" r="7" class="mm-boat"/></svg>
    <figcaption><span>${posChip(id)}</span><b>${esc(whereTxt(id))}</b><span class="muted">Position du ${esc(g.time)} · ${fmtLL(g.lat,g.lon)}</span>${g.k==='sea'?`<span class="muted">Parti depuis ${esc(g.since)} · ${esc(g.where)}</span>`:''}</figcaption></figure>`;}
/* bandeau d’identité en tête de fiche : nom, modèle, numéro de coque, copiables */
function idStrip(b){const it=(l,v,what)=>`<div class="fid-i"><span class="fid-l">${l}</span><span class="fid-v">${v?esc(v):'<span class="muted">Non fourni</span>'}</span>${v?`<button class="btn btn-ghost btn-icon fid-c" data-copy="${esc(v)}" title="Copier ${what}" aria-label="Copier ${what}">${ic('copy',18)}</button>`:''}</div>`;
  return `<div class="fid">${it('Nom',b.name,'le nom')}${it('Modèle',b.model,'le modèle')}${it('N° de coque',b.hin&&b.hin!=='—'?b.hin:'','le numéro de coque')}<div class="fid-i fid-p">${posChip(b.id)||'<span class="muted">Position inconnue</span>'}</div></div>`;}
document.addEventListener('click',e=>{const c=e.target.closest('[data-copy]');if(!c)return;e.preventDefault();e.stopPropagation();const t=c.dataset.copy;
  const ok=()=>toast(`Copié : ${t}`),ko=()=>toast(`Copie impossible : sélectionnez « ${t} »`);
  try{navigator.clipboard.writeText(t).then(ok,ko)}catch(_){ko()}},true);

/* ======================= v27 · Carte du parc (Leaflet 1.9.4 + markercluster 1.5.3 par CDN, plan simplifié en secours) ======================= */
I.wifioff='<path d="M12 20h.01"/><path d="M8.5 16.43a5 5 0 0 1 7 0"/><path d="M5 12.86a10 10 0 0 1 5.17-2.69"/><path d="M19 12.86a10 10 0 0 0-2.01-1.52"/><path d="M2 8.82a15 15 0 0 1 4.18-2.65"/><path d="M22 8.82a15 15 0 0 0-11.29-3.76"/><path d="m2 2 20 20"/>';
I.plus='<path d="M12 5v14M5 12h14"/>';I.minus='<path d="M5 12h14"/>';
S.pm={c:null,z:null,f:{crit:true,off:true,warn:true,nogps:true,ok:true},sel:null};
const PMS={crit:['Alerte','alert'],off:['Hors ligne','sigoff'],warn:['À surveiller','eye'],nogps:['Position non partagée','pinoff'],ok:['OK','check']};
const PMO={crit:0,off:1,warn:2,nogps:3,ok:4};
const pmSw=(k,cls='')=>`<span class="pmsw pm-${k} ${cls}" aria-hidden="true">${ic(PMS[k][1],cls?18:14,2)}</span>`;
/* état sur la carte : celui des capteurs du métier connecté, puis boîtier hors ligne, puis position non partagée */
function pmData(){const cols=COLS[S.role]||[];return withData().filter(b=>!b.real).map(b=>{const g=gps(b.id),B=berth(b.id);
  const bad=devicesOf(b.id).filter(d=>cols.includes(d.k)&&d.s[0]!=='ok').sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]])[0];
  const st=bad&&bad.s[0]==='crit'?'crit':!online(b.id)?'off':bad?'warn':g.k==='off'?'nogps':'ok';
  let lat=g.lat,lon=g.lon;if(lat==null){const pi=PORTS.indexOf(B.port),p=PORTXY[pi<0?0:pi],s=seedOf(b.id);lat=p[0]+((s%7)-3)*0.0006;lon=p[1]+((s%5)-2)*0.0008;}
  return {b,st,g,lat,lon,bad,B};});}
const pmWhere=x=>whereTxt(x.b.id);
function pmRow(x){return `<button class="pmrow" data-pm="${x.b.id}" aria-pressed="${S.pm.sel===x.b.id}">${pmSw(x.st)}<span class="pmr-t"><b>${esc(x.b.name)}</b><span class="muted">${esc(x.b.model||'')} · ${PMS[x.st][0]}${x.st==='off'?` · dernier envoi ${esc(V[x.b.id].lastSeen||'inconnu')}`:x.bad&&x.st!=='ok'?` : ${esc(x.bad.n)}`:''}</span><span class="pmr-p">${esc(pmWhere(x))}</span></span></button>`;}
function pmPrev(id){const x=pmData().find(y=>y.b.id===id);if(!x)return'';const v=V[id],since=x.bad?((v.since||{})[x.bad.k]||''):'';
  return `<div class="pmp-h">${bMark(x.b)}<div style="min-width:0"><b>${esc(x.b.name)}</b><div class="muted">${esc(x.b.model||'')}</div></div><button class="btn btn-ghost btn-icon" data-pmclose aria-label="Fermer l’aperçu" title="Fermer l’aperçu">${ic('x',18)}</button></div>
    <div class="pmp-s">${pmSw(x.st)} <b>${PMS[x.st][0]}</b>${x.st==='off'?`<span class="muted">· dernier envoi ${esc(v.lastSeen||'inconnu')}</span>`:''}</div>
    <div><span class="muted">Dernière alerte :</span> ${x.bad?`<b>${esc(x.bad.n)} : ${esc(x.bad.main(v))}${ttlTag(id,x.bad.k)}</b>${since?` · ${esc(since)}`:''}`:'aucune'}</div>
    <div class="muted">${esc(pmWhere(x))}${x.g.time?` · position du ${esc(x.g.time)}`:''}</div>
    ${x.g.k==='off'?gpsOffTag():''}
    <div class="pmp-a"><a class="btn btn-out" href="#capteurs" data-capboat="${id}">Voir les capteurs</a><a class="btn btn-pri" href="#bateaux" data-go-boat="${id}">Voir la fiche</a></div>`;}
function parcMapHTML(){const D=pmData(),cnt=k=>parcCount(k),vis=D.filter(x=>S.pm.f[x.st]).sort((a,c)=>PMO[a.st]-PMO[c.st]||a.b.name.localeCompare(c.b.name,'fr'));
  if(S.pm.sel&&!vis.some(x=>x.b.id===S.pm.sel))S.pm.sel=null;
  return `<section class="card"><div class="card-b" style="display:flex;flex-direction:column;gap:12px">
    <div class="pmleg" role="group" aria-label="Légende et filtres par état"><span class="muted">Légende · touchez pour filtrer :</span>${Object.keys(PMS).map(k=>`<button class="fchip pmchip" data-pmf="${k}" aria-pressed="${!!S.pm.f[k]}">${pmSw(k)} ${PMS[k][0]} <span>${cnt(k)}</span>${S.pm.f[k]?'':'<span class="pmhid">masqué</span>'}</button>`).join('')}</div>
    <div class="pmgrid"><div class="pmlist" id="pmlist" aria-label="Bateaux affichés sur la carte">${vis.length?vis.map(pmRow).join(''):'<div class="muted" style="padding:8px">Aucun bateau pour ces filtres.</div>'}</div>
      <div class="pmwrap"><div id="pmap" class="pmap" role="region" aria-label="Carte du parc"></div>
        <div class="pmctl"><button class="btn btn-out btn-icon" data-pmz="1" aria-label="Zoomer" title="Zoomer">${ic('plus',20)}</button><button class="btn btn-out btn-icon" data-pmz="-1" aria-label="Dézoomer" title="Dézoomer">${ic('minus',20)}</button><button class="btn btn-out btn-icon" data-pmz="0" aria-label="Recentrer sur les bateaux" title="Recentrer sur les bateaux">${ic('target',20)}</button></div>
        <div class="pmprev" id="pmprev" ${S.pm.sel?'':'hidden'}>${S.pm.sel?pmPrev(S.pm.sel):''}</div></div></div>
    <div class="muted" style="font-size:14px">${S.boats.length-D.length} bateaux ne sont pas sur la carte : sans boîtier (stock, mise en service) ou bateaux réels sans position. Positions d’exemple.</div></div></section>`;}
let PM=null,PMC=null,PMK={};
function loadLeaf(){if(loadLeaf.p)return loadLeaf.p;
  const add=(tag,a)=>new Promise((ok,ko)=>{const e=document.createElement(tag);Object.assign(e,a);e.onload=ok;e.onerror=ko;document.head.appendChild(e);});
  const U='https://unpkg.com/';
  loadLeaf.p=Promise.race([Promise.all([add('link',{rel:'stylesheet',href:U+'leaflet@1.9.4/dist/leaflet.css'}),add('link',{rel:'stylesheet',href:U+'leaflet.markercluster@1.5.3/dist/MarkerCluster.css'}),add('script',{src:U+'leaflet@1.9.4/dist/leaflet.js'})])
    .then(()=>add('script',{src:U+'leaflet.markercluster@1.5.3/dist/leaflet.markercluster.js'})),new Promise((_,ko)=>setTimeout(()=>ko(new Error('délai')),8000))]);
  return loadLeaf.p;}
function pmDrop(){if(PM){try{PM.remove()}catch(_){}}PM=null;PMC=null;PMK={};}
function mountParcMap(){const el=document.getElementById('pmap');pmDrop();if(!el)return;
  if(loadLeaf.failed)return pmFallback(el);
  loadLeaf().then(()=>{if(document.body.contains(el)&&window.L&&L.markerClusterGroup)buildParcMap(el);else if(document.body.contains(el))pmFallback(el);})
    .catch(()=>{loadLeaf.failed=true;if(document.body.contains(el))pmFallback(el);});}
function buildParcMap(el){
  const map=L.map(el,{zoomControl:false,minZoom:2,worldCopyJump:true}).setView(S.pm.c||[46.6,2.3],S.pm.z||6);PM=map;
  let errs=0;L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap'}).on('tileerror',()=>{if(++errs===4)el.insertAdjacentHTML('beforeend','<div class="pmnote">Fond de carte indisponible : les bateaux restent placés.</div>');}).addTo(map);
  const cl=L.markerClusterGroup({showCoverageOnHover:false,maxClusterRadius:50,spiderfyOnMaxZoom:true,
    iconCreateFunction:c=>{const ms=c.getAllChildMarkers(),w=ms.map(m=>m.options.st).sort((a,b)=>PMO[a]-PMO[b])[0],n=ms.length,nc=ms.filter(m=>m.options.st==='crit').length;
      return L.divIcon({html:`<span class="pmcl pmcl-${w}"><b>${n}</b>${nc?`<i>${ic('alert',13,2)}${nc}</i>`:''}</span>`,className:'pmcl-w',iconSize:[48,48]});}});
  pmData().filter(x=>S.pm.f[x.st]).forEach(x=>{const id=x.b.id,m=L.marker([x.lat,x.lon],{st:x.st,bid:id,title:`${x.b.name} · ${PMS[x.st][0]}${x.nogps?' · GPS non partagé, à sa place au port':''}`,keyboard:true,
      icon:L.divIcon({html:x.nogps?`<span class="pmsw pm-${x.st} pmmk pm-gpsoff" aria-hidden="true">${ic('pinoff',18,2)}</span>`:pmSw(x.st,'pmmk'),className:'pmmk-w'+(S.pm.sel===id?' sel':''),iconSize:[36,36]})});
    m.on('click',()=>pmSelect(id,false));m.on('mouseover',()=>pmHl(id,true,true));m.on('mouseout',()=>pmHl(id,false));PMK[id]=m;cl.addLayer(m);});
  cl.on('clustermouseover',e=>e.layer.getAllChildMarkers().forEach(m=>pmRowHl(m.options.bid,true)));
  cl.on('clustermouseout',e=>e.layer.getAllChildMarkers().forEach(m=>pmRowHl(m.options.bid,false)));
  map.addLayer(cl);PMC=cl;
  map.on('moveend',()=>{S.pm.c=map.getCenter();S.pm.z=map.getZoom();});}
/* secours : plan simplifié de la côte, sans fond de carte */
function pmFallback(el){const D=pmData().filter(x=>S.pm.f[x.st]).sort((a,c)=>PMO[c.st]-PMO[a.st]),ctl=el.parentElement.querySelector('.pmctl');if(ctl)ctl.hidden=true;const W=520,H=360,X=lo=>(lo+2.60)/1.9*W,Y=la=>(46.85-la)/0.95*H,P=a=>a.map(([la,lo])=>`${X(lo).toFixed(1)},${Y(la).toFixed(1)}`).join(' ');
  const coast=[[47.0,-2.2],[46.85,-2.13],[46.80,-2.10],[46.75,-2.03],[46.71,-1.96],[46.69,-1.94],[46.62,-1.88],[46.52,-1.80],[46.50,-1.79],[46.45,-1.70],[46.40,-1.55],[46.35,-1.42],[46.33,-1.30],[46.30,-1.20],[46.25,-1.15],[46.18,-1.18],[46.14,-1.17],[46.08,-1.13],[45.85,-1.05]];
  el.innerHTML=`<div class="pmfb"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Plan simplifié du parc"><rect width="${W}" height="${H}" class="mm-sea"/><polygon points="${P(coast)} ${W},${H} ${W},0" class="mm-land"/>
    ${PORTXY.map(([la,lo],i)=>`<text x="${X(lo)+14}" y="${Y(la)+5}" class="mm-t">${esc(PORTS[i].split(' · ').pop())}</text>`).join('')}
    ${D.map(x=>`<g data-pm="${x.b.id}" class="pmfb-b"><title>${esc(x.b.name)} · ${PMS[x.st][0]}</title><circle cx="${X(x.lon)+((seedOf(x.b.id)%9)-4)*3}" cy="${Y(x.lat)+((seedOf(x.b.id)%7)-3)*3}" r="7" class="pmfb-${x.st}"/></g>`).join('')}</svg>
    <div class="pmnote">${ic('info',16)} Carte détaillée indisponible : plan simplifié de la côte.</div></div>`;}
function pmRowHl(id,on){const r=document.querySelector(`#pmlist [data-pm="${id}"]`);if(r)r.classList.toggle('hl',on);return r;}
function pmHl(id,on,fromMap){const r=pmRowHl(id,on);if(on&&fromMap&&r)r.scrollIntoView({block:'nearest'});
  const m=PMK[id];if(!m||!PMC)return;const p=PMC.getVisibleParent(m),ico=p&&p._icon;if(ico)ico.classList.toggle('hl',on);}
function pmSelect(id,fromList){S.pm.sel=id;const pv=document.getElementById('pmprev');if(pv){pv.innerHTML=pmPrev(id);pv.hidden=false;}
  document.querySelectorAll('#pmlist [data-pm]').forEach(r=>r.setAttribute('aria-pressed',r.dataset.pm===id));
  Object.entries(PMK).forEach(([k,m])=>{if(m._icon)m._icon.classList.toggle('sel',k===id);});
  if(fromList&&PM&&PMK[id])PMC.zoomToShowLayer(PMK[id],()=>{PM.panTo(PMK[id].getLatLng());if(PMK[id]._icon)PMK[id]._icon.classList.add('sel');});}
document.addEventListener('click',e=>{
  const f=e.target.closest('[data-pmf]');if(f){S.pm.f[f.dataset.pmf]=!S.pm.f[f.dataset.pmf];render();return;}
  const z=e.target.closest('[data-pmz]');if(z){if(!PM)return;const d=+z.dataset.pmz;if(d>0)PM.zoomIn();else if(d<0)PM.zoomOut();else{const bd=PMC&&PMC.getBounds();if(bd&&bd.isValid())PM.fitBounds(bd,{padding:[40,40],maxZoom:12});else PM.setView([46.6,2.3],6);}return;}
  if(e.target.closest('[data-pmclose]')){S.pm.sel=null;const pv=document.getElementById('pmprev');if(pv)pv.hidden=true;document.querySelectorAll('#pmlist [data-pm]').forEach(r=>r.setAttribute('aria-pressed','false'));Object.values(PMK).forEach(m=>m._icon&&m._icon.classList.remove('sel'));return;}
  const r=e.target.closest('#pmlist [data-pm], .pmfb [data-pm]');if(r){pmSelect(r.dataset.pm,!!r.closest('#pmlist'));}});
['mouseover','focusin'].forEach(t=>document.addEventListener(t,e=>{const r=e.target.closest&&e.target.closest('#pmlist [data-pm]');if(r)pmHl(r.dataset.pm,true);}));
['mouseout','focusout'].forEach(t=>document.addEventListener(t,e=>{const r=e.target.closest&&e.target.closest('#pmlist [data-pm]');if(r&&!r.contains(e.relatedTarget))pmHl(r.dataset.pm,false);}));
{const r0=render;render=function(){r0.apply(this,arguments);if(document.getElementById('pmap'))mountParcMap();else pmDrop();};}

/* ======================= v28 · Contacter le client (numéros fictifs : plages réservées 06 39 98 / 01 99 00) ======================= */
S.mdraft=null;S.call=null;
const capW=s=>String(s||'').replace(/(^|[\s-])(\p{L})/gu,(m,a,c)=>a+c.toUpperCase());
const telFmt=n=>n.replace(/(\d{2})(?=\d)/g,'$1 ').trim(),telHref=n=>'tel:+33'+n.slice(1);
/* qui appeler : le propriétaire et un contact secondaire (gardien de port ou proche), avec sa préférence */
function contactsOf(id){const b=boat(id);if(!b||!b.owner||b.owner==='—'||b.owner==='Propriétaire non fourni')return [];
  const s=seedOf(id),B=berth(id),p2=n=>String(10+n%90);
  const own={n:capW(b.owner),r:'Propriétaire',tel:`063998${p2(s)}${p2(s*7)}`,pref:s%3===0?'msg':'call'};
  const sec=s%2?{n:`Capitainerie · ${B.port.split(' · ')[0]}`,r:'Gardien de port',tel:`019900${p2(s*3)}${p2(s*11)}`,pref:'call',note:'Peut rebrancher la prise de quai ou ouvrir le bateau'}
    :{n:`${['Claire','Marc','Julie','Thomas','Anne'][s%5]} ${capW(b.owner).split(' ').pop()}`,r:['Fille du propriétaire','Frère du propriétaire','Proche du propriétaire'][s%3],tel:`063998${p2(s*5)}${p2(s*13)}`,pref:'msg'};
  return [own,sec];}
const prefTxt=c=>c.pref==='msg'?'Préfère un message':'Préfère un appel';
const prefChip=c=>`<span class="chip c-grey">${ic(c.pref==='msg'?'msg':'phone',14)} ${prefTxt(c)}</span>`;
/* l'alerte à signaler : un capteur précis (k) ou la plus grave du bateau */
function alertOf(id,k){const v=V[id];
  if(v){const ds=devicesOf(id).filter(d=>d.s[0]!=='ok').sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]]);const d=(k&&ds.find(x=>x.k===k))||ds[0];if(!d)return null;
    return {k:d.k,n:d.n,val:d.main(v),why:d.s[1],since:(v.since||{})[d.k]||''};}
  if(typeof REALS!=='undefined'&&REALS[id]){const r=realBad(id)[0];return r?{k:'',n:r.n,val:r.val,why:r.why,since:''}:null;}
  return null;}
function alertMsg(id,k){const b=boat(id),a=alertOf(id,k),fn=capW(b.owner||'').split(' ')[0],hi=`Bonjour${fn&&!/\.$/.test(fn)&&b.owner!=='Propriétaire non fourni'?' '+fn:''},`;
  if(!a)return `${hi} nous souhaitons faire un point sur votre bateau ${b.name}. Pouvez-vous nous rappeler ?`;
  const since=/^depuis/.test(a.since)?a.since:'';
  const T={quai:`votre bateau n’est plus alimenté par la prise de quai ${since||'depuis ce matin'}. Pouvez-vous la rebrancher ou nous dire si on doit passer ?`,
    battS:`la batterie de service de votre bateau est basse (${a.val})${since?' '+since:''}. Le bateau est-il bien branché au quai ? Nous pouvons passer la vérifier.`,
    cale:`nous détectons de l’eau dans la cale de votre bateau. Nous nous en occupons : pouvez-vous nous rappeler au plus vite ?`,
    gsm:`le boîtier Seanapps de votre bateau n’envoie plus ses données ${since||'depuis quelques heures'}. Avez-vous coupé le courant à bord ? Sinon, nous pouvons passer le vérifier.`,
    porte:`la porte de cabine de votre bateau est signalée ouverte. Êtes-vous à bord ? Sinon, nous pouvons demander au port de vérifier.`,
    eh:`la révision moteur de votre bateau arrive bientôt (${a.val}). Voulez-vous que l’on fixe un rendez-vous ?`};
  return `${hi} ${T[a.k]||`une alerte « ${a.n} » (${a.val}) remonte de votre bateau ${b.name}. Pouvez-vous nous dire si tout va bien, ou si on doit passer ?`}`;}
/* les deux actions sur une alerte */
function contactActs(id,k){const C=contactsOf(id);if(!C.length)return'';
  const a=alertOf(id,k),g=a&&guideFor(a.k);
  return `${g&&gStatus(id)?`<div class="gst">${gStatus(id)}</div>`:''}<div class="cacts">${g?`<button class="btn btn-out" data-gsend="${id}|${g}">${ic('book',18)} Envoyer le guide</button>`:''}<button class="btn btn-out" data-call="${id}|${k||''}">${ic('phone',18)} Appeler</button><button class="btn btn-out" data-cmsg="${id}|${k||''}">${ic('msg',18)} Envoyer un message</button><span class="muted">${esc(C[0].n.split(' ')[0])} : ${prefTxt(C[0]).toLowerCase()}</span></div>`;}
/* bloc de la fiche : à appeler en cas de problème */
function contactsCard(b){const C=contactsOf(b.id);
  const body=C.length?C.map((c,i)=>`<div class="ccont"><div class="cc-t"><b>${esc(c.n)}</b><span class="muted">${esc(c.r)}</span>${c.note?`<span class="muted">${esc(c.note)}</span>`:''}</div>
    <div class="cc-r"><a class="cc-tel" href="${telHref(c.tel)}">${ic('phone',16)} ${telFmt(c.tel)}</a>${prefChip(c)}</div>
    <div class="cc-a"><a class="btn btn-out btn-icon" href="${telHref(c.tel)}" title="Appeler ${esc(c.n)}" aria-label="Appeler ${esc(c.n)}">${ic('phone',18)}</a>${i===0?`<button class="btn btn-out btn-icon" data-bconv="${b.id}" title="Écrire dans Messages" aria-label="Écrire à ${esc(c.n)} dans Messages">${ic('msg',18)}</button>`:`<a class="btn btn-out btn-icon" href="sms:+33${c.tel.slice(1)}" title="Envoyer un SMS à ${esc(c.n)}" aria-label="Envoyer un SMS à ${esc(c.n)}">${ic('msg',18)}</a>`}</div></div>`).join('')+'<div class="muted cc-n">Numéros d’exemple.</div>'
    :'<div class="fempty">Aucun contact enregistré pour ce bateau.</div>';
  return `<section class="fcard"><div class="fcard-hd"><b>À appeler en cas de problème</b><button class="btn btn-ghost btn-sm btn-icon" data-bedit title="Modifier les contacts" aria-label="Modifier les contacts">${ic('edit',16)}</button></div>${body}</section>`;}
/* fenêtre « Appeler » : contacts dans l'ordre de préférence, ce qu'il faut dire, noter l'appel */
function renderCall(){let el=document.getElementById('cmodal');if(!el){el=document.createElement('div');el.id='cmodal';document.body.appendChild(el);}
  if(!S.call){el.hidden=true;el.innerHTML='';document.body.style.overflow='';return;}
  const {id,k}=S.call,b=boat(id),a=alertOf(id,k),C=contactsOf(id).slice().sort((p,q)=>(p.pref==='call'?0:1)-(q.pref==='call'?0:1));
  el.hidden=false;document.body.style.overflow='hidden';
  el.innerHTML=`<div class="pm-scrim" data-cclose></div><div class="pm cm" role="dialog" aria-modal="true" aria-labelledby="cmt">
    <div class="pm-h"><div><h3 id="cmt">Appeler pour ${esc(b.name)}</h3><div class="muted">${a?`Alerte : ${esc(a.n)} · ${esc(a.val)}${a.since?' · '+esc(a.since):''}`:esc(b.model||'')}</div></div><button class="btn btn-ghost btn-icon" data-cclose aria-label="Fermer" title="Fermer">${ic('x',18)}</button></div>
    <div class="pm-b">${a?`<div class="csay"><b>À dire</b><span>${esc(alertMsg(id,k))}</span></div>`:''}
      ${C.map((c,i)=>`<div class="ccont"><div class="cc-t"><b>${esc(c.n)}</b><span class="muted">${esc(c.r)}</span></div><div class="cc-r">${prefChip(c)}</div>
        <div class="cc-a"><a class="btn ${i===0?'btn-pri':'btn-out'}" href="${telHref(c.tel)}" data-ccalled="${i}">${ic('phone',18)} ${telFmt(c.tel)}</a></div></div>`).join('')}
      <div class="muted cc-n">Numéros d’exemple. Sur ordinateur, le lien ouvre votre application d’appel.</div></div>
    <div class="pm-foot"><button class="btn btn-out" data-cmsg="${id}|${k||''}">${ic('msg',16)} Envoyer un message à la place</button><button class="btn btn-ghost" data-clog>${ic('check',16)} Noter l’appel</button></div></div>`;
  setTimeout(()=>{const f=el.querySelector('.cc-a .btn');if(f)f.focus({preventScroll:true});},30);}
function convFor(b){let c=S.convs.find(x=>x.bid===b.id||x.boat===b.name);if(!c){c={id:'n'+Date.now(),name:capW(b.owner),boat:b.name,bid:b.id,last:'',ago:'',date:'',msgs:[]};S.convs.unshift(c);}return c;}
document.addEventListener('click',e=>{
  const cl=e.target.closest('[data-call]');if(cl){e.preventDefault();e.stopPropagation();const [id,k]=cl.dataset.call.split('|');if(!contactsOf(id).length){toast('Aucun numéro enregistré pour ce client');return;}S.call={id,k};renderCall();return;}
  const cm=e.target.closest('[data-cmsg]');if(cm){e.preventDefault();e.stopPropagation();const [id,k]=cm.dataset.cmsg.split('|'),b=boat(id),a=alertOf(id,k);S.call=null;renderCall();
    goTo('messages',()=>{const c=convFor(b);S.conv=c.id;S.mdraft={c:c.id,t:alertMsg(id,k),from:a?a.n:'fiche bateau'};},()=>{const t=document.getElementById('reply');if(t){t.focus({preventScroll:true});t.setSelectionRange(t.value.length,t.value.length);}return t;});return;}
  if(!S.call)return;
  if(e.target.closest('[data-cclose]')){S.call=null;renderCall();return;}
  if(e.target.closest('[data-clog]')){const b=boat(S.call.id),a=alertOf(S.call.id,S.call.k),c=convFor(b);c.msgs.push({me:true,t:`Appel au client${a?` · alerte ${a.n}`:''}`,h:'À l’instant'});c.last='Vous : appel noté';c.ago='à l’instant';c.date='à l’instant';
    S.call=null;renderCall();render();toast('Appel noté dans Messages');return;}
},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.call){S.call=null;renderCall();}});
document.addEventListener('input',e=>{if(e.target.id==='reply'&&S.mdraft)S.mdraft.t=e.target.value;});

/* ======================= v29 · Alertes quand le bateau est en mer ======================= */
/* urgent = immédiat même en mer ; le reste attend le retour au port ; la prise de quai est normale en mer */
const URG=new Set(['cale','fumee','mvt']);
[['g06',{hum:84}],['g17',{noires:92}],['g20',{cale:true}],['g24',{carb:8}]].forEach(([id,o])=>{if(V[id])Object.assign(V[id],o);});
S.back={};S.retDone={};
const SEA0={};S.boats.forEach(b=>{if(!V[b.id])return;const g=gps(b.id);if(g.k==='sea')SEA0[b.id]={dep:g.since};});
if(SEA0.g24)S.back.g24='14 h 20';
const atSea=id=>gps(id).k==='sea';
const laterOf=id=>V[id]&&SEA0[id]?devicesOf(id).filter(d=>d.s[0]!=='ok'&&!URG.has(d.k)&&(d.k!=='quai'||S.back[id])):[];
const urgOf=id=>V[id]?devicesOf(id).filter(d=>d.s[0]!=='ok'&&URG.has(d.k)):[];
const deferred=id=>atSea(id)&&!urgOf(id).length&&laterOf(id).length>0;
const retChip=()=>`<span class="sc-badge b-ret">${ic('anchor',16)} À voir au retour au port</span>`;
const backChip=()=>`<span class="sc-badge b-back">${ic('anchor',16)} Bateau revenu : à traiter</span>`;
function retItems(){return Object.keys(SEA0).filter(id=>!S.retDone[id]&&laterOf(id).length).map(id=>({id,b:boat(id),later:laterOf(id),back:S.back[id]||null}))
  .sort((a,c)=>(a.back?0:1)-(c.back?0:1)||a.b.name.localeCompare(c.b.name,'fr'));}
function retListHTML(){const L=retItems();if(!L.length)return '<div class="fempty">Rien à voir au retour.</div>';
  return `<div class="rets">${L.map(x=>{const v=V[x.id],B=berth(x.id);
    return `<div class="ret"><div class="ret-t"><div class="ret-h"><b>${esc(x.b.name)}</b><span class="muted">${esc(x.b.model||'')}</span></div>
      <div>${x.later.map(d=>`${esc(d.n)} : <b>${esc(d.main(v))}</b>`).join(' · ')}</div>
      <div class="muted">${x.back?`Arrivé au port à ${x.back} · ${esc(B.short)}`:`Relevé en mer · parti à ${esc(SEA0[x.id].dep)} · retour à ${esc(B.short)}`}</div></div>
      <div class="ret-s">${x.back?backChip():retChip()}</div>
      <div class="ret-a">${x.back?`<button class="btn btn-ghost" data-retdone="${x.id}">${ic('check',16)} Marquer comme traité</button>`:`<button class="btn btn-ghost" data-retsim="${x.id}">Simuler le retour (démo)</button>`}<a class="btn btn-out" href="#capteurs" data-capboat="${x.id}">Voir les capteurs</a></div></div>`}).join('')}</div>`;}
function retSection(){const L=retItems(),nb=L.filter(x=>x.back).length;
  return `<div class="retsec"><div class="retsec-h"><h4>À voir au retour</h4><span class="muted">${L.length} bateau${L.length>1?'x':''}${nb?` · ${nb} revenu${nb>1?'s':''} au port`:''}</span></div>
    <div class="muted retsec-d">Problèmes non urgents relevés en mer. Les alertes urgentes (eau dans la cale, fumée, intrusion) restent immédiates.</div>${retListHTML()}</div>`;}
document.addEventListener('click',e=>{
  const s=e.target.closest('[data-retsim]');if(s){const d=new Date();S.back[s.dataset.retsim]=`${d.getHours()} h ${String(d.getMinutes()).padStart(2,'0')}`;render();toast(`${boat(s.dataset.retsim).name} est revenu au port : à traiter`);return;}
  const r=e.target.closest('[data-retdone]');if(r){S.retDone[r.dataset.retdone]=true;render();toast('Marqué comme traité');}});

/* ======================= v30 · Capteurs installés et capteurs recommandés ======================= */
/* capteurs livrés de série selon le modèle (le boîtier mesure toujours ses batteries et son réseau) */
const SERIE=[[/Lagoon/,['battS','battM','gsm','carb','eau','noires','cale']],[/Oceanis|Sun Odyssey|First/,['battS','battM','gsm','eau','cale']],
  [/Antares|Merry Fisher|Swift Trawler|Gran Turismo|Prestige|Leader|NC /,['battS','battM','gsm','carb','eh','cale']],[/Flyer|Cap Camarat/,['battS','gsm','carb','eh']],[/./,['battS','battM','gsm']]];
const serieOf=b=>SERIE.find(([re])=>re.test(b.model||''))[1];
const devName=k=>(DEV.find(d=>d.k===k)||{n:k}).n;
const hasDev=(id,k)=>!!V[id]&&V[id][k]!==undefined;
const isOutboard=b=>/Flyer|Cap Camarat/.test(b.model||''),isCata=b=>/Lagoon/.test(b.model||'');
/* commercial : capteurs du catalogue à proposer, avec une raison simple */
function salesRecos(b){const id=b.id,v=V[id]||{},B=berth(id),s=seedOf(id),out=[];
  const ser=serieOf(b),add=(k,why,sc)=>{if(PROD[k]&&!hasDev(id,k)&&!ser.includes(k))out.push({k,why,sc});};
  add('quai',s%2?'Le bateau reste à quai l’hiver : un capteur de prise de quai évite la batterie à plat.':'Quand le courant du ponton saute, le client est prévenu avant que les batteries se vident.',hasDev(id,'battS')&&v.battS<12.3?9:6);
  add('cale',/Minimes/.test(B.port)?'Bateau au port toute l’année : être prévenu d’une entrée d’eau avant les dégâts.':'Le client est absent la semaine : une entrée d’eau est signalée tout de suite.',7);
  add('porte',/Minimes/.test(B.port)?'Port très fréquenté : savoir si quelqu’un ouvre la cabine.':'Le client prête son bateau : il voit quand la cabine est ouverte.',4);
  add('mvt','Le bateau reste seul de longues semaines : toute présence à bord est signalée.',3);
  if(isCata(b))add('antiA','Catamaran avec annexe : l’annexe est l’objet le plus volé au mouillage.',8);
  if(isOutboard(b))add('antiM','Moteur hors-bord : un antivol prévient si le moteur est démonté.',8);
  if(hasDev(id,'hum')&&v.hum>75)add('trappe','Humidité élevée : savoir si les coffres restent ouverts pour aérer.',2);
  return out.sort((p,q)=>q.sc-p.sc).slice(0,3);}
/* technicien : ce qu'il observe → capteur conseillé, sans prix ni argument de vente */
function techRecos(b){const id=b.id,v=V[id]||{},s=seedOf(id),out=[];
  if(!hasDev(id,'cale')&&(id==='b4'||s%3===0))out.push({obs:`Pompe de cale : ${8+s%9} déclenchements en 7 jours (habituel : 2)`,k:'cale',why:'Savoir si l’eau vient d’une fuite et quand elle arrive.'});
  if(!hasDev(id,'quai')&&hasDev(id,'battS'))out.push({obs:`Batterie de service : baisse la nuit (${nf(Math.min(v.battS,12.2),1)} V au plus bas)`,k:'quai',why:'Vérifier si le courant du ponton est coupé la nuit.'});
  if(hasDev(id,'hum')&&v.hum>75&&!hasDev(id,'porte'))out.push({obs:`Humidité cabine : ${nf(v.hum)} %, en hausse après chaque visite`,k:'porte',why:'Voir si la cabine reste fermée sans aération après les visites.'});
  if(!hasDev(id,'battM')&&hasDev(id,'eh'))out.push({obs:'Démarrage difficile noté à la dernière révision',k:'battM',why:'Suivre la batterie moteur entre deux sorties.'});
  if(hasDev(id,'carb')&&v.carb<15&&!hasDev(id,'eh'))out.push({obs:`Carburant à ${v.carb} % après une sortie courte`,k:'eh',why:'Relier la consommation aux heures moteur pour repérer une fuite.'});
  const ser=serieOf(b);out.forEach(r=>{if(ser.includes(r.k)){r.why=`De série sur ce modèle mais non relié : à relier au boîtier. ${r.why}`;r.serie=true;}});
  return out;}
const kchip=(k,st)=>`<span class="kchip k-${st}">${ic(st==='ok'?'check':st==='miss'?'x':'target',14,2)} ${esc(devName(k))}${st==='miss'?' · non relié':''}</span>`;
function kitCard(b,cls){if(!V[b.id])return'';const id=b.id,ser=serieOf(b),inst=devicesOf(id).map(d=>d.k),added=inst.filter(k=>!ser.includes(k));
  const isCom=S.role==='commercial'||S.role==='directeur';
  const sales=isCom?salesRecos(b):[],tech=isCom?[]:techRecos(b);
  const reco=isCom
    ?(sales.length?sales.map(r=>`<div class="kreco"><div class="kr-t"><b>${esc(cap1(PROD[r.k].n))} <span class="pr">${PROD[r.k].pr}</span></b><span>${esc(r.why)}</span></div>
        ${S.sent[sentKey(id,r.k)]?`<span class="chip c-green">${ic('check',13,2.4)} Proposé</span>`:`<button class="btn btn-out" data-propose="${id}|${r.k}">Proposer au client</button>`}</div>`).join(''):'<div class="fempty">Ce bateau a déjà les capteurs utiles.</div>')
    :(tech.length?tech.map(r=>`<div class="kreco"><div class="kr-t"><span class="kr-o">${ic('eye',16)} ${esc(r.obs)}</span><b>${ic('chev',14)} ${esc(cap1(PROD[r.k]?PROD[r.k].n:devName(r.k)))}</b><span class="muted">${esc(r.why)}</span></div>
        ${S.sent['sig|'+id+'|'+r.k]?`<span class="chip c-green">${ic('check',13,2.4)} Signalé au commercial</span>`:`<button class="btn btn-ghost" data-ksig="${id}|${r.k}">Signaler au commercial</button>`}</div>`).join(''):'<div class="fempty">Rien d’inhabituel observé : pas de capteur à ajouter.</div>');
  return `<section class="${cls||'blk'} kit"><div class="kit-h"><b>Capteurs du bateau</b><span class="muted">${esc(b.model||'Modèle inconnu')}</span></div>
    <div class="kit-g"><div><div class="kit-l">De série sur ce modèle</div><div class="kchips">${ser.map(k=>kchip(k,inst.includes(k)?'ok':'miss')).join('')}</div></div>
      <div><div class="kit-l">Ajoutés sur ce bateau</div><div class="kchips">${added.length?added.map(k=>kchip(k,'add')).join(''):'<span class="muted">Aucun</span>'}</div></div></div>
    <div class="kit-l">${isCom?'Capteurs à proposer':'Capteurs conseillés d’après ce que je vois'}</div>${reco}</section>`;}
document.addEventListener('click',e=>{const k=e.target.closest('[data-ksig]');if(!k)return;const [id,c]=k.dataset.ksig.split('|');S.sent['sig|'+id+'|'+c]=true;k.outerHTML=`<span class="chip c-green">${ic('check',13,2.4)} Signalé au commercial</span>`;toast(`Suggestion transmise au commercial : ${devName(c)} sur ${boat(id).name}`);});

/* ======================= v31 · Aider le client à régler le boîtier lui-même · guides préparés pour chaque client ======================= */
const AIDE_BASE='https://www.seanapps.app/aide/';
const CONC={n:'RC Marine Saint-Gilles-Croix-de-Vie',tel:'0261912345'};
/* illustrations simples, au trait (style des icônes) */
function gIll(k){const S0='stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"',A='class="gi-a"';
  const box=(led)=>`<rect x="70" y="30" width="100" height="62" rx="10" ${S0}/><circle cx="92" cy="61" r="7" class="gi-led gi-${led}"/><path d="M110 52h42M110 70h30" ${S0}/>`;
  const D={
    switch:`<rect x="80" y="20" width="80" height="80" rx="12" ${S0}/><circle cx="120" cy="60" r="24" ${S0}/><path d="M120 60l14-14" ${S0} ${A}/><text x="150" y="38" class="gi-t">ON</text><text x="60" y="112" class="gi-t">OFF</text>`,
    led:box('ok')+`<path d="M60 61H40M180 61h20" ${S0}/>`,
    plug:box('off')+`<path d="M170 61h20m0-10v20m0-10h18m-8-8v16" ${S0} ${A}/><path d="M50 61h20" ${S0}/>`,
    wait:`<rect x="88" y="14" width="64" height="96" rx="10" ${S0}/><path d="M106 62l9 9 18-20" ${S0} ${A}/><path d="M112 24h16" ${S0}/>`,
    phone:`<rect x="88" y="14" width="64" height="96" rx="10" ${S0}/><path d="M98 40h44M98 56h44M98 72h28" ${S0}/><circle cx="135" cy="72" r="5" ${A} fill="currentColor"/>`,
    dist:box('ok')+`<rect x="20" y="48" width="26" height="26" rx="6" ${S0}/><path d="M50 61h16" ${S0} ${A} stroke-dasharray="4 4"/>`,
    open:`<circle cx="120" cy="60" r="38" ${S0}/><path d="M120 22a38 38 0 0 1 38 38" ${S0} ${A}/><path d="M158 60l-8-8m8 8l8-8" ${S0} ${A}/>`,
    pile:`<circle cx="120" cy="56" r="30" ${S0}/><circle cx="120" cy="56" r="20" ${S0} ${A}/><text x="113" y="62" class="gi-t">+</text><text x="88" y="114" class="gi-t">CR2032</text>`,
    blink:`<circle cx="120" cy="60" r="30" ${S0}/><circle cx="120" cy="60" r="7" class="gi-led gi-ok"/><path d="M84 30l-8-8M156 30l8-8M84 90l-8 8M156 90l8 8" ${S0} ${A}/>`,
    pair:`<rect x="40" y="30" width="46" height="60" rx="10" ${S0}/><circle cx="63" cy="60" r="6" class="gi-led gi-blue"/><path d="M100 60h40" ${S0} ${A} stroke-dasharray="5 5"/><rect x="150" y="14" width="56" height="92" rx="10" ${S0}/><path d="M164 44h28M164 60h28" ${S0}/>`,
    place:`<path d="M30 70c30-30 150-30 180 0" ${S0}/><path d="M30 70h180" ${S0}/><rect x="104" y="46" width="20" height="16" rx="4" ${S0} ${A}/>`,
    call:`<rect x="88" y="14" width="64" height="96" rx="10" ${S0}/><path d="M108 50c4 10 10 16 20 20l5-5 8 4v8c-20 0-37-17-37-37h8l4 8z" ${S0} ${A}/>`};
  return `<svg class="gill" viewBox="0 0 240 120" aria-hidden="true">${D[k]||''}</svg>`;}
/* où sont les choses, selon le modèle */
const BOXLOC=[[/Lagoon/,'dans le local technique de la coque bâbord','dans le local technique bâbord, au-dessus des batteries'],
  [/Oceanis|Sun Odyssey|First/,'sous la table à cartes, derrière le tableau électrique','au pied de la descente, à droite'],
  [/Flyer|Cap Camarat/,'dans la console de pilotage, derrière la trappe','dans le coffre arrière, à côté des batteries'],
  [/./,'sous le poste de pilotage, dans le coffre électrique','dans la cale moteur, côté tribord']];
const SENSLOC={cale:['au fond de la cale, sous le plancher du carré',3],porte:['sur le cadre de la porte de descente',2],mvt:['au plafond du carré',4],hum:['dans le carré, près de la table',3],fumee:['au plafond de la cabine avant',6],quai:['sur le câble de quai, côté prise du bord',5],trappe:['sous le couvercle du coffre de cockpit',4],antiA:['dans l’annexe, sous le banc',8],antiM:['sur le support du moteur hors-bord',6]};
const WIRELESS=['cale','porte','mvt','hum','fumee'];
const SNAME={cale:'capteur d’eau dans la cale',porte:'capteur de porte',mvt:'détecteur de mouvement',hum:'capteur d’humidité',fumee:'détecteur de fumée'};
/* tout ce qu'il faut savoir du client et de son bateau pour lui écrire un guide */
function gCtx(id){const b=boat(id),v=V[id]||{},L=BOXLOC.find(([re])=>re.test(b.model||'')),B=berth(id),g=gps(id),fn=capW(b.owner||'').split(' ')[0];
  const sens=WIRELESS.filter(k=>v[k]!==undefined).map(k=>{const p=id==='b4'&&k==='porte'?8:15+(seedOf(id+k)*7)%86;return {k,n:cap1(SNAME[k]),loc:SENSLOC[k][0],m:SENSLOC[k][1],pile:p,silent:p<10};});
  return {id,b,v,fn:fn&&!/\.$/.test(fn)&&b.owner!=='Propriétaire non fourni'?fn:'',owner:capW(b.owner),model:b.model||'votre bateau',boxLoc:L[1],cbLoc:L[2],B,port:B.port.split(' · ')[0],shared:g.k!=='off',
    on:online(id),gsm:v.gsm,last:v.lastSeen||'',since:(v.since||{}).gsm||'',battS:v.battS,sens,low:sens.filter(s=>s.pile<20),silent:sens.find(s=>s.silent),
    tech:PEOPLE.technicien.n,reco:(typeof salesRecos==='function'?salesRecos(b)[0]:null)};}
const telTxt=n=>telFmt(n);
const GUIDES={
  off:{t:'Le boîtier ne répond plus',slug:'boitier-hors-ligne',
    why:c=>!c.on?`Boîtier hors ligne ${c.since||''} (réseau ${c.gsm}/5)`.replace('  ',' '):null,
    intro:c=>!c.on?`Votre boîtier n’envoie plus ses données ${c.since||'depuis quelques heures'}. Dernier signal ${c.last} : ${c.gsm} barre${c.gsm>1?'s':''} de réseau sur 5.`:`Votre boîtier fonctionne bien en ce moment (${c.gsm}/5 barres). Gardez ce guide pour plus tard.`,
    steps:c=>[
      ['switch','Vérifier le courant à bord',`Sur votre ${c.model}, le coupe-batterie est ${c.cbLoc}. Mettez-le sur ON.${c.battS!=null?` Votre batterie de service est à ${nf(c.battS,1)} V : ${c.battS>=12.2?'c’est bon.':`elle est basse. Rebranchez la prise de quai au ${c.B.short}.`}`:''}`],
      ['led','Regarder le voyant du boîtier',`Le boîtier est ${c.boxLoc}. Vert fixe : tout va bien. Orange qui clignote : il cherche le réseau. Éteint : pas de courant, revenez à l’étape 1.`],
      ['plug','Redémarrer le boîtier','Débranchez le câble gris marqué « Seanapps » 10 secondes, puis rebranchez-le. Le voyant passe à l’orange, puis au vert.'],
      ['wait','Patienter 15 minutes',c.gsm<=2?`Au ${c.B.short} (${c.port}), le réseau est faible : ${c.gsm}/5 barres. Si le voyant reste orange, ${c.tech} peut poser une petite antenne extérieure.`:'Les données reviennent dans l’application. Vous recevez une notification quand c’est fait.'],
      ['call','Toujours rien ?',`Appelez ${c.tech}, votre technicien chez ${CONC.n}, au ${telTxt(CONC.tel)}. Il voit les données du boîtier et peut vous guider.`]]},
  sensor:{t:'Un capteur ne remonte plus',slug:'capteur-silencieux',
    why:c=>c.silent?`${c.silent.n} : plus de nouvelles (pile ${c.silent.pile} %)`:null,
    intro:c=>c.silent?`Votre ${c.silent.n.toLowerCase()} n’envoie plus rien depuis 3 jours. Sa pile est à ${c.silent.pile} % : c’est sûrement la cause.`:c.sens.length?`Vos ${c.sens.length} capteurs sans fil répondent bien en ce moment. Gardez ce guide pour plus tard.`:'Votre bateau n’a pas encore de capteur sans fil.',
    steps:c=>{const s=c.silent||c.sens[0];if(!s)return [['phone','Pas de capteur sans fil',`${c.b.name} n’a pas encore de capteur sans fil. Votre concession peut vous en proposer.`]];
      return [['phone','Repérer le capteur',`Dans l’application, ouvrez « ${c.b.name} » : ${s.silent?`le ${s.n.toLowerCase()} est en gris.`:'un capteur en gris est un capteur silencieux.'}`],
      ['dist','Vérifier sa place',`Votre ${s.n.toLowerCase()} est ${s.loc}, à ${s.m} m du boîtier (${c.boxLoc}). Vérifiez que rien de métallique n’a été posé entre les deux.`],
      ['pile','Regarder la pile',s.pile<20?`Sa pile est à ${s.pile} % : changez-la. Suivez le guide « Changer la pile d’un capteur », préparé pour votre bateau.`:`Sa pile est à ${s.pile} % : elle est bonne, passez à l’étape suivante.`],
      ['pair','Appairer à nouveau',`Si le capteur reste en gris, appairez-le comme au premier jour : Mon bateau › ${s.n} › Appairer.`]];}},
  pile:{t:'Changer la pile d’un capteur',slug:'changer-pile',
    why:c=>c.low.length?`${c.low.length} pile${c.low.length>1?'s':''} faible${c.low.length>1?'s':''} : ${c.low.map(s=>`${s.n.toLowerCase()} ${s.pile} %`).join(', ')}`:null,
    intro:c=>c.low.length?`Sur ${c.b.name}, ${c.low.length} capteur${c.low.length>1?'s ont':' a'} une pile faible : ${c.low.map(s=>`${s.n.toLowerCase()} (${s.pile} %)`).join(', ')}.`:`Toutes les piles de ${c.b.name} sont bonnes${c.sens.length?` : ${c.sens.map(s=>`${s.n.toLowerCase()} ${s.pile} %`).join(', ')}`:''}.`,
    steps:c=>{const s=c.low[0]||c.sens[0]||{n:'Capteur',loc:'à son emplacement'};const nb=Math.max(1,c.low.length);
      return [['open','Ouvrir le capteur',`Le ${s.n.toLowerCase()} est ${s.loc}. Tournez le couvercle d’un quart de tour vers la gauche.`],
      ['pile','Remplacer la pile',`Il vous faut ${nb} pile${nb>1?'s':''} CR2032. Mettez la face + vers le haut. ${CONC.n} peut vous les remettre au prochain passage.`],
      ['blink','Refermer et vérifier','Le voyant clignote deux fois : le capteur est reparti. Il redevient vert dans l’application en moins de 5 minutes.']];}},
  pair:{t:'Appairer un nouveau capteur',slug:'appairer-capteur',
    why:c=>c.reco&&S.sent[sentKey(c.id,c.reco.k)]?`${cap1(PROD[c.reco.k].n)} proposé au client`:null,
    intro:c=>{const r=c.reco&&PROD[c.reco.k];return r?`Pour installer votre ${r.n} sur ${c.b.name}.`:`Pour ajouter un capteur sur ${c.b.name}.`;},
    steps:c=>{const r=c.reco&&PROD[c.reco.k],nm=r?r.n:'nouveau capteur',loc=c.reco&&SENSLOC[c.reco.k]?SENSLOC[c.reco.k][0]:'là où il doit surveiller';
      return [['phone','Ouvrir l’application',`À bord de ${c.b.name}, près du boîtier (${c.boxLoc}) : Mon bateau › Ajouter un capteur.`],
      ['pair','Appuyer 3 secondes',`Appuyez sur le bouton du ${nm} jusqu’à ce que le voyant clignote en bleu.`],
      ['place','Le poser au bon endroit',`Placez-le ${loc}, puis choisissez cet emplacement dans la liste et validez.`]];}}};
function faqFor(c){const has=k=>c.v[k]!==undefined;return [
  ['Le boîtier consomme-t-il ma batterie ?',`Très peu : moins qu’un feu de mouillage.${c.battS!=null?` Votre batterie de service est à ${nf(c.battS,1)} V aujourd’hui.`:''} Le boîtier se met en veille sous 11,8 V.`],
  ['Pourquoi mes données arrivent-elles en retard ?',`Au ${c.B.short} (${c.port}), votre boîtier capte ${c.gsm}/5 barres. Les données sont gardées à bord et envoyées dès que le réseau revient.`],
  ['Dois-je couper le boîtier l’hiver ?',`Non. Laissez le coupe-batterie (${c.cbLoc}) sur ON et la prise de quai branchée : vous serez prévenu en cas de problème.`],
  ['Quelle pile pour mes capteurs ?',c.sens.length?`Une pile CR2032 pour chacun de vos ${c.sens.length} capteurs sans fil : ${c.sens.map(s=>`${s.n.toLowerCase()} (${s.pile} %)`).join(', ')}.`:'Votre bateau n’a pas encore de capteur sans fil.'],
  ['En mer, vais-je recevoir les alertes ?',has('cale')?'Oui pour les urgences : eau dans la cale'+(has('fumee')?', fumée':'')+(has('mvt')?', intrusion':'')+'. Les autres alertes attendent votre retour au port.':`Les alertes non urgentes attendent votre retour. ${c.b.name} n’a pas encore de capteur d’eau dans la cale : demandez-le à ${CONC.n}.`],
  ['Qui voit mes données ?',`Vous et ${CONC.n}. Votre position est ${c.shared?'partagée':'non partagée'} : vous pouvez changer cela à tout moment dans l’application.`],
  ['Le guide n’a pas suffi ?',`Appelez ${c.tech} au ${telTxt(CONC.tel)}, ou écrivez depuis l’application : il voit les données de ${c.b.name}.`]];}
S.guide={g:null,step:0,id:null};
S.gsent={b4:{g:'off',at:'hier à 17 h 40',seen:'hier à 18 h'}};
/* côté pro : le guide a-t-il été envoyé, ouvert ? */
function gStatus(id){const x=S.gsent[id];if(!x)return'';const t=GUIDES[x.g].t;
  return x.seen?`<span class="gseen is-seen">${ic('eye',16)} Guide « ${esc(t)} » consulté ${esc(x.seen)}</span>`
    :`<span class="gseen">${ic('send',16)} Guide « ${esc(t)} » envoyé ${esc(x.at)} · pas encore ouvert <button class="btn btn-ghost btn-sm" data-gseen="${id}">Simuler l’ouverture (démo)</button></span>`;}
const guideFor=k=>k==='gsm'?'off':k==='hubB'?'pile':null;
const gLink=(c,G)=>`${AIDE_BASE}${G.slug}?bateau=${encodeURIComponent(c.b.hin||c.id)}`;
function sendGuide(id,g){const c=gCtx(id),G=GUIDES[g],cv=convFor(c.b),w=G.why(c);
  cv.msgs.push({me:true,t:`Bonjour${c.fn?' '+c.fn:''}, ${w?G.intro(c).replace(/^Votre/,'votre').replace(/^Sur/,'sur').replace(/^Pour/,'pour')+' ':''}Voici un guide préparé pour ${c.b.name} (${c.model}) : « ${G.t} », ${G.steps(c).length} étapes, environ 5 minutes.\n${gLink(c,G)}\nSi ça ne suffit pas, ${c.tech} vous appelle.`,h:'À l’instant'});
  cv.last='Vous : guide « '+G.t+' »';cv.ago='à l’instant';cv.date='à l’instant';
  const d=new Date();S.gsent[id]={g,at:`aujourd’hui à ${d.getHours()} h ${String(d.getMinutes()).padStart(2,'0')}`,seen:null};
  render();toast(`Guide préparé pour ${c.b.name} envoyé à ${c.owner} dans Messages`);}
/* fiche : aider le client, guides classés selon son bateau */
function guideCard(b){if(!contactsOf(b.id).length||!V[b.id])return'';const c=gCtx(b.id),L=Object.entries(GUIDES).map(([k,G])=>({k,G,w:G.why(c)})).sort((p,q)=>(q.w?1:0)-(p.w?1:0));
  return `<section class="fcard"><div class="fcard-hd"><b>Aider le client</b></div>
    ${gStatus(b.id)?`<div class="gst">${gStatus(b.id)}</div>`:''}
    <div class="muted" style="font-size:14px">Avant d’appeler : envoyez à ${esc(c.owner)} un guide préparé pour ${esc(b.name)}.</div>
    <div class="glist">${L.map(({k,G,w})=>`<div class="gli"><span class="gli-t"><span>${ic('book',16)} ${esc(G.t)}</span>${w?`<span class="gwhy">${ic('alert',14)} Conseillé : ${esc(w)}</span>`:''}</span>
      <span class="gli-a"><button class="btn btn-ghost btn-sm btn-icon" data-gopen="${k}" data-gfor="${b.id}" title="Voir le guide de ${esc(c.owner)}" aria-label="Voir le guide « ${esc(G.t)} » préparé pour ${esc(b.name)}">${ic('eye',18)}</button><button class="btn btn-out btn-sm" data-gsend="${b.id}|${k}">Envoyer</button></span></div>`).join('')}</div></section>`;}
/* page : aperçu exact de ce que verra le client */
function vGuides(){
  const cands=S.boats.filter(x=>V[x.id]&&contactsOf(x.id).length);
  if(!S.guide.id||!cands.some(x=>x.id===S.guide.id))S.guide.id=(cands.find(x=>!online(x.id))||cands[0]).id;
  const c=gCtx(S.guide.id),g=S.guide.g&&GUIDES[S.guide.g];
  const pick=`<label class="gpick"><span>Client</span><select id="gboat" class="bsel">${cands.map(x=>`<option value="${x.id}" ${x.id===c.id?'selected':''}>${esc(capW(x.owner))} · ${esc(x.name)}</option>`).join('')}</select></label>`;
  const head=`<div class="top"><div class="h1">Guides pour vos clients</div>${pick}</div>
    <div class="wrap"><div class="gpro">${ic('eye',16)}<span>Aperçu de ce que verra <b>${esc(c.owner)}</b> : chaque guide est préparé pour ${esc(c.b.name)} (${esc(c.model)}), avec ses données du jour.</span>${gStatus(c.id)?`<span class="gpro-s">${gStatus(c.id)}</span>`:''}</div>`;
  if(g){const steps=g.steps(c),n=steps.length,i=Math.min(S.guide.step,n-1),[ill,t,d]=steps[i];
    return head+`<section class="card gview" aria-labelledby="gvt"><div class="card-b">
      <div class="gv-top"><button class="btn btn-ghost gback" data-gopen="">${ic('back',16)} Tous les guides</button><button class="btn btn-out" data-gsend="${c.id}|${S.guide.g}">${ic('send',16)} Envoyer à ${esc(c.fn||c.owner)}</button></div>
      <h2 id="gvt">${esc(g.t)}</h2><div class="gfor">${c.fn?`Bonjour ${esc(c.fn)}, ${esc(g.intro(c).replace(/^./,x=>x.toLowerCase()))}`:esc(g.intro(c))}</div>
      <ol class="gsteps" aria-label="Étapes">${steps.map((s,j)=>`<li class="${j===i?'on':j<i?'done':''}"><button data-gstep="${j}" aria-current="${j===i?'step':'false'}" aria-label="Étape ${j+1} : ${esc(s[1])}">${j<i?ic('check',14,2.4):j+1}</button></li>`).join('')}</ol>
      <div class="gstep" aria-live="polite">${gIll(ill)}<div><div class="muted">Étape ${i+1} sur ${n}</div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></div>
      <div class="gnav"><button class="btn btn-out" data-gstep="${i-1}" ${i===0?'disabled':''}>${ic('back',16)} Précédent</button>${i<n-1?`<button class="btn btn-pri" data-gstep="${i+1}">Suivant ${ic('chev',16)}</button>`:`<button class="btn btn-pri" data-gopen="">${ic('check',16)} C’est réglé</button>`}</div>
      <div class="muted gfoot">Votre technicien : ${esc(c.tech)}, ${esc(CONC.n)} · ${telTxt(CONC.tel)} (numéro d’exemple)</div></div></section></div>`;}
  const L=Object.entries(GUIDES).map(([k,G])=>({k,G,w:G.why(c)})).sort((p,q)=>(q.w?1:0)-(p.w?1:0));
  return head+`<div class="gtoday"><b>${esc(c.b.name)} aujourd’hui</b><span>${c.on?`${ic('check',16)} Boîtier en ligne (${c.gsm}/5)`:`${ic('sigoff',16)} Boîtier hors ligne ${esc(c.since)}`}</span><span>${ic('pin',16)} ${esc(c.B.short)} · ${esc(c.port)}</span><span>${ic('batmed',16)} ${c.sens.length} capteur${c.sens.length>1?'s':''} sans fil${c.low.length?` · ${c.low.length} pile${c.low.length>1?'s':''} faible${c.low.length>1?'s':''}`:''}</span></div>
    <div class="ggrid">${L.map(({k,G,w})=>`<button class="card gcard ${w?'is-reco':''}" data-gopen="${k}">${gIll(G.steps(c)[0][0])}${w?`<span class="gwhy">${ic('alert',14)} Conseillé pour ${esc(c.b.name)}</span>`:''}<b>${esc(G.t)}</b><span class="muted">${esc(G.intro(c))}</span><span class="gcta">${G.steps(c).length} étapes ${ic('chev',14)}</span></button>`).join('')}</div>
    <section class="card"><div class="card-b"><h3 style="margin:0 0 8px">Vos questions, nos réponses pour ${esc(c.b.name)}</h3><div class="faq">${faqFor(c).map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></div></section></div>`;}
document.addEventListener('click',e=>{
  const s=e.target.closest('[data-gsend]');if(s){e.preventDefault();e.stopPropagation();const [id,g]=s.dataset.gsend.split('|');sendGuide(id,g);return;}
  const o=e.target.closest('[data-gopen]');if(o){e.preventDefault();e.stopPropagation();if(typeof closeNewsCard==='function')closeNewsCard();S.guide.g=o.dataset.gopen||null;S.guide.step=0;if(o.dataset.gfor)S.guide.id=o.dataset.gfor;if(route()!=='guides')location.hash='#guides';else{render();document.getElementById('main').scrollTop=0;}return;}
  const st=e.target.closest('[data-gstep]');if(st&&!st.disabled){e.stopPropagation();S.guide.step=+st.dataset.gstep;render();return;}
  const sn=e.target.closest('[data-gseen]');if(sn){e.stopPropagation();S.gsent[sn.dataset.gseen].seen='à l’instant';render();toast('Le client a ouvert le guide');}},true);
document.addEventListener('change',e=>{if(e.target.id==='gboat'){S.guide.id=e.target.value;render();}});

/* ======================= v38 · Tableau de bord : d'autres versions à essayer (Classique, Synthèse, Activité) ======================= */
S.dstyle=(()=>{try{return localStorage.getItem('sp-dstyle')||'classique'}catch(e){return 'classique'}})();S.dvOpen=false;S.dbar=null;S.dday=null;S.dplan=0;
const DSTYLES=[['classique','grid','Classique','Les cases à déplier, comme avant'],['synthese','pulse','Synthèse','Un grand chiffre, les alertes à côté, le tableau des bateaux'],['activite','clock','Activité','La semaine, la progression, le bateau à la une, le planning']];
function dvBtn(){const cur=DSTYLES.find(x=>x[0]===S.dstyle)||DSTYLES[0];
  return `<div class="dvwrap"><button class="btn btn-out" data-dvopen aria-expanded="${S.dvOpen}" aria-haspopup="true">${ic(cur[1],18)} Version : ${cur[2]} ${ic('chev',14)}</button>
    ${S.dvOpen?`<div class="dvmenu" role="menu">${DSTYLES.map(([k,i,l,d])=>`<button role="menuitemradio" aria-checked="${k===S.dstyle}" data-dstyle="${k}"><span class="dv-i">${ic(i,18)}</span><span><b>${l}</b><span class="muted">${d}</span></span>${k===S.dstyle?ic('check',16,2.2):''}</button>`).join('')}</div>`:''}</div>`;}
const PEOPLE_FN=()=>(PEOPLE[S.user]||PEOPLE[S.role]||{n:''}).n.split(' ')[0];
const avatar=n=>{const p=capW(n||'').split(' ').filter(Boolean);return `<span class="dav" aria-hidden="true">${esc((p[0]||'?')[0]+(p[1]?p[1][0]:''))}</span>`;};
const fleetB=()=>withData().filter(b=>!b.real);
function stateCounts(){const B=fleetB(),off=B.filter(b=>!online(b.id)).length,st=B.map(b=>boatState(b.id));
  return [['ok','OK',st.filter(s=>s==='ok').length,'check'],['warn','À surveiller',st.filter(s=>s==='warn').length,'eye'],['crit','En alerte',st.filter(s=>s==='crit').length,'alert'],['off','Boîtiers hors ligne',off,'sigoff']];}
/* série principale selon le métier */
function mainSeries(){
  if(S.role==='commercial'){const M=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.'],V2=[380,0,950,1420,2100,1680,760,310,540,890,180];
    return {t:'Ventes de capteurs et services',unit:'€',lab:M,val:V2,big:nf(V2.reduce((a,b)=>a+b,0))+' €',vs:`${nf(V2[10])} € en novembre, ${nf(V2[9])} € en octobre`,up:V2[10]>=V2[9],tip:i=>`${nf(V2[i])} € vendus`,per:'Mois'};}
  const W=['S35','S36','S37','S38','S39','S40','S41','S42','S43','S44','S45','S46'],A=[3,2,4,1,2,5,3,6,4,3,5,7],now=alerts().length;
  return {t:S.role==='atelier'?'Interventions créées par les capteurs':'Alertes capteurs',unit:'',lab:W,val:A,big:`${now} alertes ouvertes`,vs:`${A[11]} cette semaine, ${A[10]} la semaine dernière`,up:A[11]<=A[10],tip:i=>`${A[i]} alerte${A[i]>1?'s':''}`,per:'Semaines'};}
function pillChart(s){const off=Math.max(0,s.val.length-8),val=s.val.slice(off),lab=s.lab.slice(off),mx=Math.max(...val,1),n=val.length,sel=S.dbar==null||S.dbar>=n?n-1:S.dbar;
  return `<div class="pch" role="group" aria-label="${esc(s.t)} par ${s.per.toLowerCase()}">${val.map((v,i)=>`<button class="pcol ${i===sel?'on':''}" data-dbar="${i}" aria-pressed="${i===sel}" aria-label="${esc(lab[i])} : ${esc(s.tip(i+off))}">
      <span class="pval">${i===sel?esc(s.tip(i+off)):''}</span><span class="pbar" style="height:${Math.max(4,v/mx*100)}%"></span><span class="plab">${esc(lab[i])}</span></button>`).join('')}</div>`;}
function sideList(){
  if(S.role==='commercial'){const L=oppList();return ['Ventes à proposer',L.length,L.slice(0,3).map(o=>{const b=boat(o.b);return `<a class="dal" href="#capteurs" data-capboat="${b.id}"><span><b>${esc(b.name)}</b><span>${esc(o.p)}</span></span><span class="dal-r">${esc(o.pr)}</span></a>`;}).join(''),'#dashboard'];}
  const L=alerts();return ['Alertes en cours',L.length,L.slice(0,3).map(a=>`<a class="dal" href="#capteurs" data-capboat="${a.b.id}"><span><b>${esc(a.b.name)}</b><span>${esc(a.d.n)} : ${esc(a.val)}</span></span>${stChip(a.sev)}</a>`).join(''),'#capteurs'];}
function vSynthese(){const s=mainSeries(),[lt,ln,lh,lgo]=sideList(),SC=stateCounts();
  const rows=fleetB().map(b=>({b,st:boatState(b.id)})).filter(r=>r.st!=='ok').sort((a,c)=>RANK[a.st]-RANK[c.st]).slice(0,5);
  return `<div class="dsyn">
    <section class="dcard dmain"><div class="dch"><h3>${esc(s.t)}</h3><span class="dper">${s.per==='Mois'?'8 derniers mois':'8 dernières semaines'}</span></div>
      <div class="dbig"><b>${esc(s.big)}</b><span>${esc(s.vs)}</span></div>
      ${pillChart(s)}</section>
    <div class="dside">
      <section class="dcard"><div class="dch"><h3>${lt}</h3><span class="dnum">${ln}</span></div><div class="dals">${lh||'<div class="fempty">Rien en cours.</div>'}</div>${ln>3?`<a class="btn btn-ghost dmore" href="${lgo}">Voir tout ${ic('chev',14)}</a>`:''}</section>
      <section class="dcard"><div class="dch"><h3>Bateaux suivis</h3><span class="dnum">${fleetB().length}</span></div>
        <div class="dsts">${SC.map(([k,l,n,i])=>`<div class="dst2"><span>${ic(i,16)} ${l}</span><b>${n}</b></div>`).join('')}</div></section>
    </div>
    <section class="dcard dtab"><div class="dch"><h3>Bateaux à regarder</h3><a class="btn btn-out" href="#capteurs" style="margin-left:auto">Voir tout le parc</a></div>
      ${rows.length?`<div class="dtw"><table><thead><tr><th>Bateau</th><th>Propriétaire</th><th>État</th></tr></thead><tbody>
      ${rows.map(({b,st})=>`<tr data-capboat="${b.id}" tabindex="0"><td><b>${esc(b.name)}</b> <span class="muted">${esc(b.model||'')}</span></td><td>${esc(capW(b.owner))}</td><td>${stChip(st)}</td></tr>`).join('')}</tbody></table></div>`:'<div class="fempty">Tous les bateaux vont bien.</div>'}</section>
  </div>`;}
{const vD0=vDashboard;vDashboard=function(){
  if(S.dstyle==='classique'||!['synthese','activite'].includes(S.dstyle))return vD0().replace('<div class="h1">Tableau de bord</div>',`<div class="h1">Tableau de bord</div>${dvBtn()}`);
  const ro=roleOf(S.role);
  return `<div class="top"><div class="h1">Tableau de bord</div>${dvBtn()}</div><div class="wrap"><p class="role-intro"><b>Bonjour ${esc(PEOPLE_FN())}.</b> Vue ${ro.l.toLowerCase()} · version « ${DSTYLES.find(x=>x[0]===S.dstyle)[2]} » à essayer.</p>${S.dstyle==='synthese'?vSynthese():vActivite()}<div class="proto-note">Prototype · données d’exemple</div></div>`;};}
document.addEventListener('click',e=>{const t=e.target;
  if(t.closest('[data-dvopen]')){S.dvOpen=!S.dvOpen;render();return;}
  const st=t.closest('[data-dstyle]');if(st){S.dstyle=st.dataset.dstyle;S.dvOpen=false;try{localStorage.setItem('sp-dstyle',S.dstyle)}catch(_){}render();toast(`Version « ${DSTYLES.find(x=>x[0]===S.dstyle)[2]} » du tableau de bord`);return;}
  if(S.dvOpen&&!t.closest('.dvwrap')){S.dvOpen=false;render();}
  const b=t.closest('[data-dbar]');if(b){S.dbar=+b.dataset.dbar;render();return;}
  const d=t.closest('[data-dday]');if(d){S.dday=+d.dataset.dday;render();return;}
  const tr=t.closest('.tsel,.cmore')?null:t.closest('tr[data-capboat]');if(tr){S.capBoat=tr.dataset.capboat;location.hash='#capteurs';return;}
  const p=t.closest('[data-dplan]');if(p&&!p.disabled){S.dplan=Math.max(0,S.dplan+ +p.dataset.dplan);render();return;}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.dvOpen){S.dvOpen=false;render();}
  if(e.target.matches&&e.target.matches('[data-dask]')&&e.key==='Enter'){const q=document.getElementById('gq');if(q){q.value=e.target.value;q.focus();q.dispatchEvent(new Event('input',{bubbles:true}));}}
  if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('tr[data-capboat]')){e.preventDefault();e.target.click();}});

/* ======================= Tableau de bord · version « Pilotage » : des graphiques qu'on ouvre et dans lesquels on zoome ======================= */
DSTYLES.push(['pilotage','target','Pilotage','Des graphiques à ouvrir : cliquez pour zoomer dans les données']);
S.pz={m:'alertes',path:[],o:50,dir:'in'};S.pline={tab:'batt',day:null,hov:null};S.pilAnim=false;
const RMm=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const PW=['S35','S36','S37','S38','S39','S40','S41','S42','S43','S44','S45','S46'],PA=[3,2,4,1,2,5,3,6,4,3,5,7],PJ=['lun.','mar.','mer.','jeu.','ven.','sam.','dim.'],PJL=['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'];
const ALK=[['battS','Batterie de service','Tension basse'],['quai','Prise de quai','Débranchée'],['hum','Humidité cabine','Trop humide'],['gsm','Boîtier Seanapps','Réseau faible'],['cale','Eau dans la cale','Eau détectée'],['eh','Moteur','Révision proche']];
function weekDays(w){const d=[0,0,0,0,0,0,0];for(let i=0;i<PA[w];i++)d[(w*5+i*i*3)%7]++;return d;}
function dayAlerts(w,d){const F=fleetB(),n=weekDays(w)[d],out=[];for(let i=0;i<n;i++){const b=F[(w*7+d*3+i*11)%F.length],k=ALK[(w+d+i*2)%ALK.length],h=6+((w*3+d*5+i*7)%15);
  out.push({b,k,h,m:(w*13+i*17)%60,st:k[0]==='cale'||(i===0&&w===11)?'crit':'warn'});}return out.sort((a,c)=>a.h-c.h);}
const stc={ok:'OK',warn:'À surveiller',crit:'Alerte',off:'Hors ligne'};
/* barres verticales génériques : chaque barre peut être zoomée */
function zBars(items,act,unit){const mx=Math.max(...items.map(i=>i.v),1);
  return `<div class="zb" role="group">${items.map((it,i)=>`<button class="zbc ${it.st?'is-'+it.st:''}" ${act?`data-pzz="${i}" data-pzn="${items.length}"`:''} aria-label="${esc(it.l)} : ${it.v}${unit||''}${act?'. Zoomer':''}" ${act?'':'disabled'}>
    <span class="zbw"><span class="zbv">${it.v}${unit||''}</span><span class="zbb" style="height:${Math.max(3,it.v/mx*100)}%"></span></span><span class="zbl">${esc(it.l)}</span></button>`).join('')}</div>`;}
function zList(rows){return `<div class="zl">${rows.map(r=>`<a class="zli" href="#capteurs" data-pzgo="${r.b.id}|${r.k||''}">${r.h?`<span class="zlh">${r.h}</span>`:''}<span class="zlt"><b>${esc(r.b.name)}</b><span>${esc(r.t)}</span></span>${r.st?stChip(r.st):''}</a>`).join('')}</div>`;}
/* chaque mesure : ses niveaux de zoom */
const PZM={
  alertes:{t:'Alertes',lv:p=>{
    if(!p.length)return {crumb:'12 semaines',sub:'Touchez une semaine pour voir ses jours',body:zBars(PW.map((l,i)=>({l,v:PA[i]})),true)};
    if(p.length===1){const w=p[0];return {crumb:`Semaine ${PW[w].slice(1)}`,sub:'Touchez un jour pour voir ses alertes, heure par heure',body:zBars(weekDays(w).map((v,i)=>({l:PJ[i],v})),true)};}
    const [w,d]=p,A=dayAlerts(w,d);return {crumb:`${PJL[d]}`,sub:`${A.length} alerte${A.length>1?'s':''} ce jour-là · touchez-en une pour ouvrir la courbe`,
      body:`<div class="zh" aria-hidden="true">${Array.from({length:24},(_,h)=>{const n=A.filter(a=>a.h===h);return `<span class="${n.length?'is-'+(n.some(a=>a.st==='crit')?'crit':'warn'):''}" title="${h} h">${h%6===0?`<em>${h} h</em>`:''}</span>`;}).join('')}</div>`+(A.length?zList(A.map(a=>({b:a.b,k:a.k[0],h:`${a.h} h ${String(a.m).padStart(2,'0')}`,t:`${a.k[1]} · ${a.k[2]}`,st:a.st}))):'<div class="fempty">Aucune alerte ce jour-là.</div>')};}},
  batt:{t:'Batteries de service',lv:p=>{const F=fleetB().filter(b=>V[b.id].battS!=null),bins=[];for(let x=11.2;x<13.2;x+=0.2)bins.push(+x.toFixed(1));
    const stOf=v=>v<11.8?'crit':v<12.2?'warn':'ok';
    if(!p.length)return {crumb:`${F.length} bateaux`,sub:'Nombre de bateaux par tension · touchez une tranche',body:zBars(bins.map(x=>({l:nf(x,1),v:F.filter(b=>V[b.id].battS>=x&&V[b.id].battS<x+0.2).length,st:stOf(x+0.1)})),true,'')};
    const x=bins[p[0]],B=F.filter(b=>V[b.id].battS>=x&&V[b.id].battS<x+0.2).sort((a,c)=>V[a.id].battS-V[c.id].battS);
    return {crumb:`${nf(x,1)} à ${nf(x+0.2,1)} V`,sub:`${B.length} bateau${B.length>1?'x':''} · touchez-en un pour ouvrir sa courbe`,body:B.length?zList(B.map(b=>({b,k:'battS',t:`${nf(V[b.id].battS,1)} V`,st:stOf(V[b.id].battS)}))):'<div class="fempty">Aucun bateau dans cette tranche.</div>'};}},
  reseau:{t:'Réseau des boîtiers',lv:p=>{const F=fleetB(),lvl=[0,1,2,3,4,5];
    if(!p.length)return {crumb:`${F.length} boîtiers`,sub:'Barres de réseau mobile · touchez un niveau',body:zBars(lvl.map(l=>({l:`${l} / 5`,v:F.filter(b=>V[b.id].gsm===l).length,st:l<=1?'crit':l<=2?'warn':'ok'})),true)};
    const l=lvl[p[0]],B=F.filter(b=>V[b.id].gsm===l);return {crumb:`${l} barre${l>1?'s':''} sur 5`,sub:`${B.length} boîtier${B.length>1?'s':''}`,body:B.length?zList(B.map(b=>({b,k:'gsm',t:`Dernier envoi ${V[b.id].lastSeen||'—'} · ${berth(b.id).short}`,st:l<=1?'crit':l<=2?'warn':'ok'}))):'<div class="fempty">Aucun boîtier à ce niveau.</div>'};}},
  sante:{t:'État du parc',lv:p=>{const F=fleetB(),K=['ok','warn','crit'];
    if(!p.length)return {crumb:`${F.length} bateaux`,sub:'Touchez un état pour voir les bateaux',body:zBars(K.map(k=>({l:stc[k],v:F.filter(b=>boatState(b.id)===k).length,st:k})),true)};
    const k=K[p[0]],B=F.filter(b=>boatState(b.id)===k);return {crumb:stc[k],sub:`${B.length} bateau${B.length>1?'x':''}`,body:zList(B.map(b=>{const d=devicesOf(b.id).filter(x=>x.s[0]!=='ok')[0];return {b,k:d&&d.k,t:d?`${d.n} : ${d.main(V[b.id])}`:`${b.model||''} · tout va bien`,st:k};}))};}}};
let PZ_LAST=null,LC_LAST=null;
function pzPanel(){const pk=S.pz.m+'|'+S.pz.path.join(','),anP=pk!==PZ_LAST;PZ_LAST=pk;const M=PZM[S.pz.m],levels=[];for(let i=0;i<=S.pz.path.length;i++)levels.push(M.lv(S.pz.path.slice(0,i)));const L=levels[levels.length-1];
  return `<section class="dcard pzp" aria-label="${esc(M.t)}, vue zoomée"><div class="dch"><h3>${esc(M.t)}</h3>
      <nav class="pzbc" aria-label="Niveau de zoom">${levels.map((x,i)=>i<levels.length-1?`<button data-pzup="${i}">${esc(x.crumb)}</button>${ic('chev',14)}`:`<span aria-current="page">${esc(x.crumb)}</span>`).join('')}</nav>
      <span class="pzz">${S.pz.path.length?`<button class="btn btn-out btn-icon" data-pzup="${S.pz.path.length-1}" title="Dézoomer" aria-label="Dézoomer">${ic('minus',20)}</button>`:''}</span></div>
    <div class="muted pzs">${esc(L.sub)}</div>
    <div class="pzc ${RMm()||!anP?'':(S.pz.dir==='in'?'zin':'zout')+' anim'}" style="--ox:${S.pz.o}%">${L.body}</div></section>`;}
/* petites cartes chiffrées : chacune ouvre son graphique */
function kpiCards(){const F=fleetB(),ok=F.filter(b=>boatState(b.id)==='ok').length,on=F.filter(b=>online(b.id)).length,bt=F.filter(b=>V[b.id].battS>=12.2).length,pct=Math.round(ok/F.length*100);
  const gauge=`<svg viewBox="0 0 120 64" class="kg" aria-hidden="true">${Array.from({length:21},(_,i)=>{const a=Math.PI*(1-i/20),r1=48,r2=i/20<=pct/100?58:54;return `<line x1="${60+r1*Math.cos(a)}" y1="${60-r1*Math.sin(a)}" x2="${60+r2*Math.cos(a)}" y2="${60-r2*Math.sin(a)}" class="${i/20<=pct/100?'on':''}"/>`;}).join('')}</svg>`;
  const mini=(vals,cls)=>`<span class="km ${cls||''}" aria-hidden="true">${vals.map((v,i)=>`<i style="height:${Math.max(8,v/Math.max(...vals)*100)}%" class="${i===vals.length-1?'on':''}"></i>`).join('')}</span>`;
  const C=[['sante','État du parc',`<b data-count="${pct}">${pct}</b><small>%</small>`,`${ok} bateaux sans problème`,gauge],
    ['alertes','Alertes',`<b data-count="${PA[11]}">${PA[11]}</b><small>cette semaine</small>`,`${PA[10]} la semaine dernière`,mini(PA)],
    ['batt','Batteries',`<b data-count="${bt}">${bt}</b><small>/ ${F.length}</small>`,'au-dessus de 12,2 V',mini([1,2,3,5,8,12,9,6,3],'is-grad')],
    ['reseau','Boîtiers en ligne',`<b data-count="${on}">${on}</b><small>/ ${F.length}</small>`,`${F.length-on} hors ligne`,mini([0,1,1,3,4,5].map(l=>F.filter(b=>V[b.id].gsm===l).length+0.3))]];
  return `<div class="kps">${C.map(([k,t,n,s,g])=>`<button class="kp ${S.pz.m===k?'on':''}" data-pzm="${k}" aria-pressed="${S.pz.m===k}"><span class="kp-t">${t}<span class="kp-o">${ic('target',14)} Ouvrir</span></span><span class="kp-n">${n}</span><span class="kp-s">${s}</span>${g}</button>`).join('')}</div>`;}
/* courbe de tendance (7 jours) : survol = infobulle, clic sur un jour = zoom heure par heure */
function lineData(){const t=S.pline.tab;
  if(S.pline.day==null)return {lab:PJ,val:t==='batt'?[12.62,12.58,12.55,12.49,12.51,12.44,12.40]:[64,66,69,71,70,73,76],thr:t==='batt'?12.2:80,unit:t==='batt'?' V':' %',dec:t==='batt'?2:0,click:true};
  const d=S.pline.day,base=t==='batt'?[12.62,12.58,12.55,12.49,12.51,12.44,12.40][d]:[64,66,69,71,70,73,76][d];
  return {lab:Array.from({length:24},(_,h)=>`${h} h`),val:Array.from({length:24},(_,h)=>+(t==='batt'?base+0.18*Math.sin((h-14)/24*2*Math.PI)-(h<7?0.08:0):base+6*Math.sin((h-4)/24*2*Math.PI)).toFixed(t==='batt'?2:0)),thr:t==='batt'?12.2:80,unit:t==='batt'?' V':' %',dec:t==='batt'?2:0,click:false};}
function lineChart(){const lk=S.pline.tab+'|'+S.pline.day,anL=lk!==LC_LAST;LC_LAST=lk;const D=lineData(),W=360,H=200,L=34,R=10,T=26,B=24,n=D.val.length,lo=Math.min(...D.val,D.thr),hi=Math.max(...D.val,D.thr),pd=(hi-lo)*0.15||1;
  const X=i=>L+i/(n-1)*(W-L-R),Y=v=>T+(hi+pd-v)/(hi-lo+2*pd)*(H-T-B),hv=S.pline.hov;
  const path=D.val.map((v,i)=>`${i?'L':'M'}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(''),area=path+`L${X(n-1)},${H-B}L${X(0)},${H-B}Z`;
  return `<svg class="lc ${RMm()||!anL?'':'zin'}" style="--ox:${S.pline.day==null?50:(S.pline.day+0.5)/7*100}%" viewBox="0 0 ${W} ${H}" role="img" aria-label="Moyenne du parc : ${D.val.map((v,i)=>`${D.lab[i]} ${nf(v,D.dec)}${D.unit}`).join(', ')}" data-lc="${n}">
    <line x1="${L}" x2="${W-R}" y1="${Y(D.thr)}" y2="${Y(D.thr)}" class="lc-thr"/><text x="${W-R}" y="${Y(D.thr)-5}" text-anchor="end" class="lc-t lc-tr">Seuil ${nf(D.thr,D.dec)}${D.unit}</text>
    <path d="${area}" class="lc-a"/><path d="${path}" class="lc-l"/>
    ${D.val.map((v,i)=>(n<=7||i%6===0)?`<text x="${X(i)}" y="${H-6}" text-anchor="middle" class="lc-t">${esc(D.lab[i])}</text>`:'').join('')}
    ${hv!=null&&hv<n?`<line x1="${X(hv)}" x2="${X(hv)}" y1="${T-6}" y2="${H-B}" class="lc-x"/><circle cx="${X(hv)}" cy="${Y(D.val[hv])}" r="5" class="lc-d"/>
      <g transform="translate(${Math.min(Math.max(X(hv),L+42),W-R-42)},${T-14})"><rect x="-42" y="-11" width="84" height="22" rx="11" class="lc-tip"/><text text-anchor="middle" y="4" class="lc-tt">${nf(D.val[hv],D.dec)}${D.unit}</text></g>`:''}
    ${D.val.map((v,i)=>`<rect x="${X(i)-(W-L-R)/(n-1)/2}" y="${T}" width="${(W-L-R)/(n-1)}" height="${H-T-B}" class="lc-hit" data-lch="${i}" ${D.click?`data-lcd="${i}"`:''}/>`).join('')}</svg>`;}
function vPilotage(){const F=fleetB(),ev=alerts().slice(0,4),gs=Object.entries(S.gsent||{}).slice(0,1);
  const log=[...ev.map(a=>({i:a.sev==='crit'?'alert':'eye',c:a.sev,t:a.sev==='crit'?'Alerte':'À surveiller',h:`${a.b.name} · ${a.d.n}`,w:a.since||'récent',id:a.b.id})),...gs.map(([id,x])=>({i:'book',c:'info',t:'Guide consulté',h:`${boat(id).name} · ${GUIDES[x.g].t}`,w:x.seen||x.at,id}))];
  const P=PLAN.map((p,i)=>({...p,b:boat(p.b),r:i===0?'En cours':i<3?'Prévue':'À planifier',rc:i===0?'info':i<3?'ok':'grey'}));
  return `<div class="dpil">
    <div class="dpil-l">
      ${aiCard()}
      <div class="pq">${[['capteurs','pulse','Capteurs','Tout le parc, capteur par capteur'],['capteurs','pin','Carte du parc','Où sont les bateaux'],['guides','book','Guides clients','À envoyer avant d’appeler']].map(([h,i,t,s],j)=>`<a class="pqc" href="#${h}" ${j===1?'data-cview2="carte"':''}><span class="pqi">${ic(i,18)}</span><span><b>${t}</b><span>${s}</span></span>${ic('chev',16)}</a>`).join('')}</div>
      <div class="dch"><h3>En un coup d’œil</h3><span class="muted" style="font-size:14px">Touchez une carte pour ouvrir son graphique</span></div>
      ${kpiCards()}
      ${pzPanel()}
      <section class="dcard"><div class="dch"><h3>Interventions</h3><span class="muted" style="font-size:14px">Créées à partir des capteurs et des inspections</span></div>
        <div class="dtw"><table class="ptab"><thead><tr><th>Bateau</th><th>Intervention</th><th>Origine</th><th>Jour</th><th>Statut</th></tr></thead><tbody>
        ${P.map(p=>`<tr data-capboat="${p.b.id}" tabindex="0"><td><b>${esc(p.b.name)}</b></td><td>${esc(p.t)}</td><td class="muted">${esc(p.o)}</td><td>${esc(p.d)}</td><td><span class="pchip is-${p.rc}">${p.r}</span></td></tr>`).join('')}</tbody></table></div></section>
    </div>
    <div class="dpil-r">
      <section class="dcard"><div class="dch"><h3>Tendance du parc</h3><span class="muted" style="font-size:14px">${S.pline.day==null?'7 derniers jours':`${PJL[S.pline.day]}, heure par heure`}</span></div>
        <div class="seg ptabs" role="tablist">${[['batt','Batteries'],['hum','Humidité']].map(([k,l])=>`<button role="tab" aria-selected="${S.pline.tab===k}" aria-pressed="${S.pline.tab===k}" data-pltab="${k}">${l}</button>`).join('')}</div>
        ${S.pline.day!=null?`<button class="btn btn-ghost pback" data-plback>${ic('back',16)} Revenir aux 7 jours</button>`:''}
        ${lineChart()}
        <div class="muted" style="font-size:14px">${S.pline.day==null?'Moyenne du parc. Touchez un jour pour zoomer heure par heure.':'Survolez la courbe pour lire une valeur.'}</div></section>
      <section class="dcard"><div class="dch"><h3>Journal d’activité</h3></div>
        <div class="plog">${log.map(l=>`<a class="plg" href="#capteurs" data-capboat="${l.id}"><span class="plg-i is-${l.c}">${ic(l.i,18)}</span><span><span class="plg-t is-${l.c}">${l.t}</span><b>${esc(l.h)}</b></span><span class="muted">${esc(l.w)}</span></a>`).join('')}</div></section>
    </div></div>`;}
function pilAnimate(){if(S.pilAnim||RMm())return;const els=[...document.querySelectorAll('.kps [data-count]')];if(!els.length)return;S.pilAnim=true;const t0=performance.now(),D=700;
  const fin=()=>els.forEach(el=>{if(el.isConnected)el.textContent=el.dataset.count;});
  const step=t=>{const p=Math.max(0,Math.min(1,(t-t0)/D)),e=1-Math.pow(1-p,3);els.forEach(el=>{el.textContent=Math.round(+el.dataset.count*e);});if(p<1)requestAnimationFrame(step);else fin();};
  requestAnimationFrame(step);setTimeout(fin,D+150);}
{const vD1=vDashboard;vDashboard=function(){if(S.dstyle!=='pilotage')return vD1();const ro=roleOf(S.role);
  return `<div class="top"><div class="h1">Tableau de bord</div>${dvBtn()}</div><div class="wrap">${vPilotage()}<div class="proto-note">Prototype · données d’exemple · vue ${ro.l.toLowerCase()}</div></div>`;};}
{const r2=render;render=function(){r2.apply(this,arguments);if(document.querySelector('.dpil'))pilAnimate();};}
document.addEventListener('click',e=>{const t=e.target;
  const hs=t.closest('[data-phs]');if(hs){const q=document.getElementById('gq');if(q){q.value=hs.dataset.phs;GS.q=q.value;GS.sel=0;GS.global=true;GS.open=true;renderResults();q.focus();window.scrollTo({top:0});document.getElementById('main').scrollTop=0;}return;}
  const m=t.closest('[data-pzm]');if(m){S.pz={m:m.dataset.pzm,path:[],o:50,dir:'in'};render();const p=document.querySelector('.pzp');if(p)p.scrollIntoView({block:'nearest',behavior:RMm()?'auto':'smooth'});return;}
  const z=t.closest('[data-pzz]');if(z){const i=+z.dataset.pzz,n=+z.dataset.pzn;S.pz.path=S.pz.path.concat(i);S.pz.o=(i+0.5)/n*100;S.pz.dir='in';render();return;}
  const u=t.closest('[data-pzup]');if(u){S.pz.path=S.pz.path.slice(0,+u.dataset.pzup);S.pz.dir='out';render();return;}
  const pt=t.closest('[data-pltab]');if(pt){S.pline={tab:pt.dataset.pltab,day:null,hov:null};render();return;}
  if(t.closest('[data-plback]')){S.pline.day=null;S.pline.hov=null;render();return;}
  const g=t.closest('[data-pzgo]');if(g){e.preventDefault();const [id,k]=g.dataset.pzgo.split('|');if(k)goBoatSensor(id,k);else goBoatSensors(id);return;}
  const d=t.closest('[data-lcd]');if(d){S.pline.day=+d.dataset.lcd;S.pline.hov=null;render();return;}});
document.addEventListener('mouseover',e=>{const h=e.target.closest&&e.target.closest('[data-lch]');if(!h)return;const i=+h.dataset.lch;if(S.pline.hov===i)return;S.pline.hov=i;const svg=document.querySelector('.lc');if(svg){const tmp=document.createElement('div');tmp.innerHTML=lineChart();const nw=tmp.firstElementChild;nw.classList.remove('zin');svg.replaceWith(nw);}});

/* Tableau de bord · version « Activité » refaite : peu de couleurs, zoom et listes au clic */
S.act={day:null,fam:null,st:null};let ACT_LAST=null;
const ACT_FAM=[['bat','Batteries','zap',14,['battS','battM','quai','sol']],['box','Boîtier et réseau','signal',9,['gsm']],['mot','Moteur','gauge',6,['eh','carb']],['met','Météo et humidité','droplet',5,['hum','pres','tc']]];
function vActivite(){const AK={d:String(S.act.day),f:S.act.fam,s:S.act.st},A0=ACT_LAST||{};ACT_LAST=AK;const anD=AK.d!==A0.d,anF=AK.f!==A0.f,anS=AK.s!==A0.s;const A=weekDays(11),avg=A.reduce((a,b)=>a+b,0)/7,mx=Math.max(...A,1),RM_=RMm();
  const SC=stateCounts(),tot=fleetB().length,okp=Math.round(SC[0][2]/tot*100);
  const doneT=S.tasks.filter(t=>t.done).length,openT=S.tasks.filter(t=>!t.done).length;
  const top=alerts()[0],fb=top?top.b:fleetB()[0],C=contactsOf(fb.id),v=V[fb.id];
  const P=PLAN.map(p=>({...p,b:boat(p.b)})),pi=Math.max(0,Math.min(S.dplan,P.length-3)),PP=P.slice(pi,pi+3);
  /* semaine : clic sur un jour = zoom sur la journée */
  let week;
  if(S.act.day==null)week=`<div class="dbig"><b>${A.reduce((a,b)=>a+b,0)}</b><span>alertes cette semaine · moyenne ${nf(avg,1)} par jour</span></div>
    <div class="awk ${RM_||!anD?'':'zout anim'}" role="group" aria-label="Alertes par jour, touchez un jour pour zoomer"><span class="aavg" style="bottom:calc(${avg/mx*100}% * .82 + 26px)"></span>
      ${A.map((n,i)=>`<button class="awc" data-actday="${i}" aria-label="${PJL[i]} : ${n} alerte${n>1?'s':''}. Zoomer"><span class="awv">${n}</span><span class="awb" style="height:${Math.max(4,n/mx*100)*.82}%"></span><span class="plab">${PJ[i]}</span></button>`).join('')}</div>
    <div class="muted ahint">${ic('target',14)} Touchez un jour pour voir ses alertes heure par heure</div>`;
  else{const d=S.act.day,AL=dayAlerts(11,d);
    week=`<nav class="pzbc" aria-label="Niveau de zoom"><button data-actday="">7 jours</button>${ic('chev',14)}<span aria-current="page">${PJL[d]}</span></nav>
    <div class="${RM_||!anD?'':'zin anim'}" style="--ox:${(d+0.5)/7*100}%"><div class="dbig"><b>${AL.length}</b><span>alerte${AL.length>1?'s':''} ${PJL[d].toLowerCase()}</span></div>
      <div class="zh" aria-hidden="true">${Array.from({length:24},(_,h)=>{const n=AL.filter(a=>a.h===h);return `<span class="${n.length?'is-on':''}">${h%6===0?`<em>${h} h</em>`:''}</span>`;}).join('')}</div>
      ${AL.length?zList(AL.map(a=>({b:a.b,k:a.k[0],h:`${a.h} h ${String(a.m).padStart(2,'0')}`,t:`${a.k[1]} · ${a.k[2]}`,st:a.st}))):'<div class="fempty">Aucune alerte ce jour-là.</div>'}</div>
    <button class="btn btn-ghost pback" data-actday="">${ic('back',16)} Revenir à la semaine</button>`;}
  /* sources : clic = la liste des alertes en cours de cette famille */
  const src=ACT_FAM.map(([k,l,i,n,keys])=>{const open=S.act.fam===k,L=open?alerts().filter(a=>keys.includes(a.d.k)):[];
    return `<button class="arow ${open?'on':''}" data-actfam="${k}" aria-expanded="${open}"><span class="arow-i">${ic(i,18)}</span><span><b>${l}</b><span class="muted">${n} alertes en 90 jours</span></span><span class="xch ${open?'open':''}">${ic('chev',16)}</span></button>
      ${open?`<div class="aexp ${anF?'anim':''}">${L.length?zList(L.map(a=>({b:a.b,k:a.d.k,t:`${a.d.n} : ${a.val}`,st:a.sev}))):'<div class="fempty">Aucune alerte en cours dans cette famille.</div>'}</div>`:''}`;}).join('');
  /* état du parc : clic = les bateaux de cet état */
  const sts=SC.slice(0,3).map(([k,l,n,i])=>{const open=S.act.st===k,B=open?fleetB().filter(b=>boatState(b.id)===k):[];
    return `<button class="arow ${open?'on':''}" data-actst="${k}" aria-expanded="${open}"><span class="arow-i">${ic(i,18)}</span><span><b>${l}</b><span class="muted">${Math.round(n/tot*100)} % du parc</span></span><b class="arow-n">${n}</b><span class="xch ${open?'open':''}">${ic('chev',16)}</span></button>
      ${open?`<div class="aexp ${anS?'anim':''}">${zList(B.slice(0,8).map(b=>{const d=devicesOf(b.id).filter(x=>x.s[0]!=='ok')[0];return {b,k:d&&d.k,t:d?`${d.n} : ${d.main(V[b.id])}`:`${b.model||''}`,st:null};}))}${B.length>8?`<a class="btn btn-ghost" href="#capteurs">Voir les ${B.length} bateaux</a>`:''}</div>`:''}`;}).join('');
  return `<div class="dact act2">
    <section class="dcard dweek"><div class="dch"><h3>Activité du parc</h3><span class="dper">7 derniers jours</span></div>${week}
      <div class="dsrc2"><h4>D’où viennent les alertes</h4>${src}</div></section>
    <section class="dcard dprog"><div class="dch"><h3>État du parc</h3></div>
      <div class="dbig"><b>${okp} %</b><span>des bateaux sans problème</span></div>
      <div class="arows">${sts}</div>
      <div class="dcnt2">${[['clock',openT,'À faire aujourd’hui'],['check',doneT,'Traitées'],['hist',PLAN.length,'Interventions prévues']].map(([i,n,l])=>`<div>${ic(i,18)}<b>${n}</b><span>${l}</span></div>`).join('')}</div></section>
    <section class="dcard dfeat"><div class="dtags">${stChip(boatState(fb.id))}<span class="muted">${esc(fb.model||'')}</span></div>
      <h3>${esc(fb.name)}</h3><p class="muted">${top?`${esc(top.d.n)} : ${esc(top.val)}. ${esc(top.txt)}.`:'Aucune alerte en cours.'}</p>
      <div class="dfl"><div><span class="muted">À prévenir</span><b>${C.length?esc(C[0].n)+(C.length>1?` +${C.length-1}`:''):'—'}</b></div><div><span class="muted">Charge batterie</span><b>${v.soc!=null?v.soc+' %':'—'}</b></div></div>
      <a class="btn btn-pri dfgo" href="#capteurs" data-capboat="${fb.id}">Voir les capteurs</a></section>
    <section class="dcard dplan"><div class="dch"><h3>Mon planning</h3><span class="dpn"><button class="btn btn-out btn-icon" data-dplan="-1" ${pi===0?'disabled':''} aria-label="Interventions précédentes">${ic('back',18)}</button><span>Cette semaine</span><button class="btn btn-out btn-icon" data-dplan="1" ${pi>=P.length-3?'disabled':''} aria-label="Interventions suivantes">${ic('chev',18)}</button></span></div>
      <div class="dpls">${PP.map((p,i)=>`<a class="dpl2 ${pi+i===0?'on':''}" href="#capteurs" data-capboat="${p.b.id}"><span class="dpl-d">${esc(p.d)}${pi+i===0?'<span class="dnow2">Aujourd’hui</span>':''}</span><b>${esc(p.t)}</b><span class="muted">${esc(p.b.name)} · ${esc(p.o)}</span>${p.st==='crit'?stChip('crit'):''}</a>`).join('')}</div></section>
  </div>`;}
document.addEventListener('click',e=>{const t=e.target;
  const d=t.closest('[data-actday]');if(d){S.act.day=d.dataset.actday===''?null:+d.dataset.actday;render();return;}
  const f=t.closest('[data-actfam]');if(f){S.act.fam=S.act.fam===f.dataset.actfam?null:f.dataset.actfam;render();return;}
  const s=t.closest('[data-actst]');if(s){S.act.st=S.act.st===s.dataset.actst?null:s.dataset.actst;render();return;}});

/* ======================= v40 · Offres avec IA (simulées, aucune IA réelle appelée) =======================
   1 Seanapps Pro · 2 Pro + Assistant IA (analyse du jour) · 3 Pro + IA prédictive (pannes annoncées) */
S.offer=(()=>{try{const o=+(localStorage.getItem('sp-offer')||3);return o>1?3:1}catch(e){return 3}})();S.offerOpen=false;S.pAll=false;S.pplanned={};S.aiSkip={};
const OFFERS=[[1,'Seanapps Pro','Ce que vous avez aujourd’hui'],[3,'Pro + IA','L’analyse du jour, quoi faire en premier et les pannes annoncées avant le client']];
const offBadge=n=>`<span class="obadge o3">${ic('sparkle',14)} IA</span>`;
/* ---- niveau 3 : prévisions (reprises de la v32) ---- */
const PRED_HUM=(S.boats.find(b=>/^g/.test(b.id)&&V[b.id]&&V[b.id].hum!==undefined&&!(typeof SEA0!=='undefined'&&SEA0[b.id]))||{id:'b6'}).id;
const PRED=[
  {id:'b2',t:'Batterie de service',obs:'La tension la plus basse de chaque nuit baisse un peu plus chaque semaine.',u:'V',dec:2,pts:[12.46,12.41,12.35,12.28,12.20,12.11,12.02,11.94],thr:11.6,thrL:'Batterie à plat',
    est:'Batterie à plat probable d’ici 10 jours',conf:3,confWhy:'baisse régulière sur 8 semaines',data:'Tension la plus basse de chaque nuit, 8 semaines (56 relevés du boîtier)',plan:'Test et remplacement de la batterie de service',
    msg:'votre batterie de service perd un peu de charge chaque semaine. D’après nos relevés, elle risque d’être à plat d’ici une dizaine de jours. Nous pouvons passer la tester : quel jour vous arrange ?'},
  {id:'b3',t:'Pompe de cale',obs:'La pompe de cale se déclenche de plus en plus souvent, même sans pluie.',u:'déclenchements par semaine',dec:0,pts:[2,2,3,3,5,6,8,11],thr:20,thrL:'Pompe saturée',
    est:'Fuite probable qui s’aggrave : pompe saturée d’ici 3 semaines',conf:2,confWhy:'hausse nette, mais la pluie peut fausser les chiffres',data:'Déclenchements de la pompe de cale, 8 semaines, comparés à la météo du port',plan:'Recherche de fuite : presse-étoupe et passe-coques',
    msg:'la pompe de cale de votre bateau se déclenche de plus en plus souvent. Cela peut venir d’une petite fuite. Nous vous proposons de passer vérifier avant que cela ne s’aggrave.'},
  {id:'b7',t:'Température moteur',obs:'À vitesse de croisière, le moteur chauffe un peu plus à chaque sortie.',u:'°C',dec:0,pts:[81,81,82,83,83,84,85,86],thr:92,thrL:'Alarme surchauffe',
    est:'Surchauffe probable dans environ 15 h de moteur',conf:2,confWhy:'seulement 10 sorties mesurées',data:'Température moteur à 2 500 tr/min, 10 dernières sorties',plan:'Circuit de refroidissement : roue à aubes et filtre à eau de mer',
    msg:'le moteur de votre bateau chauffe un peu plus à chaque sortie. Il faudrait contrôler le circuit de refroidissement avant votre prochaine navigation. Voulez-vous fixer un rendez-vous ?'},
  {id:'b6',t:'Santé de la batterie',obs:'La santé de la batterie de service baisse plus vite que d’habitude.',u:'%',dec:0,pts:[96,95,93,92,90,88,86,84],thr:70,thrL:'À remplacer',
    est:'Remplacement à prévoir avant l’été 2027',conf:3,confWhy:'baisse régulière sur 8 mois',data:'Santé de la batterie calculée chaque mois, 8 mois',plan:'Remplacement de la batterie de service',
    msg:'la batterie de service de votre bateau vieillit plus vite que prévu. Il faudra sans doute la remplacer avant l’été. Nous pouvons le prévoir pendant l’hivernage.'},
  {id:PRED_HUM,t:'Humidité cabine',obs:'L’humidité monte chaque semaine depuis le début de l’automne.',u:'%',dec:0,pts:[62,64,65,67,70,71,74,76],thr:85,thrL:'Moisissure',
    est:'Moisissure probable d’ici 3 semaines',conf:1,confWhy:'dépend beaucoup de la météo',data:'Humidité moyenne de chaque semaine, 8 semaines',plan:'Pose d’un déshumidificateur',
    msg:'l’humidité monte dans la cabine de votre bateau. Pour éviter la moisissure, nous pouvons installer un déshumidificateur. Cela vous intéresse ?'}];
PRED.forEach((p,i)=>p.i=i);
const CONF=['','Faible','Moyenne','Élevée'];
const confChip=n=>`<span class="pconf" aria-label="Confiance ${CONF[n].toLowerCase()}"><span class="pdots" aria-hidden="true">${[1,2,3].map(j=>`<i class="${j<=n?'on':''}"></i>`).join('')}</span>Confiance ${CONF[n].toLowerCase()}</span>`;
/* petite courbe : 8 mesures, projection en pointillés jusqu'au seuil */
function predChart(p){const W=300,H=132,L=8,R=8,T=18,Bm=36,n=p.pts.length,last=p.pts[n-1],sl=(last-p.pts[n-4])/3||0.0001;
  const steps=Math.max(3,Math.min(6,Math.round((p.thr-last)/sl))),N=n-1+steps,lo=Math.min(...p.pts,p.thr),hi=Math.max(...p.pts,p.thr),pad=(hi-lo)*0.12||1;
  const X=i=>L+i/N*(W-L-R),Y=v=>T+(hi+pad-v)/(hi-lo+2*pad)*(H-T-Bm),f=v=>nf(v,p.dec);
  const line=p.pts.map((v,i)=>`${i?'L':'M'}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join('');
  return `<svg class="pchart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(p.t)} : de ${f(p.pts[0])} à ${f(last)} ${esc(p.u)} en 8 mesures, seuil « ${esc(p.thrL)} » à ${f(p.thr)}">
    <line x1="${L}" x2="${W-R}" y1="${Y(p.thr)}" y2="${Y(p.thr)}" class="pc-thr"/><text x="${L}" y="${Y(p.thr)+(p.thr<last?16:-6)}" class="pc-t pc-tr">${esc(p.thrL)} · ${f(p.thr)}</text>
    <path d="${line}" class="pc-line"/><path d="M${X(n-1)},${Y(last)}L${X(N)},${Y(p.thr)}" class="pc-proj"/>
    <circle cx="${X(n-1)}" cy="${Y(last)}" r="4" class="pc-dot"/><circle cx="${X(N)}" cy="${Y(p.thr)}" r="4" class="pc-end"/>
    <text x="${L}" y="${H-6}" class="pc-t">${f(p.pts[0])}</text><text x="${X(n-1)+4}" y="${H-6}" text-anchor="end" class="pc-t">aujourd’hui ${f(last)}</text><text x="${W-R}" y="${H-6}" text-anchor="end" class="pc-t">prévision</text></svg>`;}
function predCard(p,showBoat){const b=boat(p.id),canPlan=S.role!=='commercial';
  return `<article class="pcard"><div class="pc-h">${pplus()}<b>${showBoat?`${esc(b.name)} · `:''}${esc(p.t)}</b>${confChip(p.conf)}</div>
    <div class="pc-b">${predChart(p)}<div class="pc-x">
      <div class="pc-est">${ic('clock',18)}<b>${esc(p.est)}</b></div>
      <div><span class="muted">Ce que l’on observe :</span> ${esc(p.obs)}</div>
      <div><span class="muted">Confiance ${CONF[p.conf].toLowerCase()} :</span> ${esc(p.confWhy)}.</div>
      <div class="pc-data">${ic('info',16)}<span><b>Estimation</b>, pas une certitude. Basée sur : ${esc(p.data)}.</span></div></div></div>
    <div class="pc-a">${canPlan?(S.pplanned[p.i]?`<span class="chip c-green">${ic('check',13,2.4)} Ajouté au planning</span>`:`<button class="btn btn-out" data-pplan="${p.i}">${ic('clock',16)} Planifier une intervention</button>`):''}<button class="btn btn-out" data-pmsg="${p.i}">${ic('msg',16)} Prévenir le client</button>${showBoat?`<a class="btn btn-ghost" href="#capteurs" data-capboat="${p.id}">Voir le bateau</a>`:''}</div></article>`;}

const pplus=()=>offBadge(3);
/* affichage compact : l'échéance d'abord, une ligne par prévision, le détail en dépliant */
const PMETA={'Batterie de service':['Batterie à plat',10,'10 jours'],'Pompe de cale':['Fuite qui s’aggrave',21,'3 semaines'],'Température moteur':['Surchauffe moteur',14,'≈ 15 h moteur'],'Santé de la batterie':['Batterie à remplacer',200,'avant l’été'],'Humidité cabine':['Moisissure',21,'3 semaines']};
PRED.forEach(p=>{const m=PMETA[p.t]||[p.est,99,''];p.short=m[0];p.days=m[1];p.when=m[2];});
S.pOpen=null;
function spark(p){const W=120,H=36,n=p.pts.length,lo=Math.min(...p.pts,p.thr),hi=Math.max(...p.pts,p.thr),pad=(hi-lo)*0.1||1,X=i=>2+i/(n+2)*(W-4),Y=v=>3+(hi+pad-v)/(hi-lo+2*pad)*(H-6);
  return `<svg class="psp" viewBox="0 0 ${W} ${H}" aria-hidden="true"><line x1="2" x2="${W-2}" y1="${Y(p.thr)}" y2="${Y(p.thr)}" class="pc-thr"/><path d="${p.pts.map((v,i)=>`${i?'L':'M'}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join('')}" class="pc-line"/><path d="M${X(n-1)},${Y(p.pts[n-1])}L${X(n+2)},${Y(p.thr)}" class="pc-proj"/></svg>`;}
const urg=p=>p.days<=10?'crit':p.days<=30?'warn':'ok';
function predRow(p,parc){const b=boat(p.id),open=S.pOpen===p.i,canPlan=S.role!=='commercial';
  return `<div class="prow ${open?'open':''}"><button class="prow-m" data-popen="${p.i}" aria-expanded="${open}">
      <span class="pw is-${urg(p)}">${ic('clock',16)}<b>${esc(p.when)}</b></span>
      <span class="pwhat"><b>${esc(p.short)}</b><span class="muted">${parc?`${esc(b.name)} · `:''}${esc(p.t)}</span></span>
      ${spark(p)}
      <span class="pcf" title="Confiance ${CONF[p.conf].toLowerCase()}"><span class="pdots" aria-hidden="true">${[1,2,3].map(j=>`<i class="${j<=p.conf?'on':''}"></i>`).join('')}</span>${CONF[p.conf]}</span>
      <span class="xch ${open?'open':''}">${ic('chev',16)}</span></button>
    <span class="prow-a"><button class="btn btn-out btn-icon" data-pmsg="${p.i}" title="Prévenir le client" aria-label="Prévenir ${esc(capW(b.owner))}">${ic('msg',18)}</button>${canPlan?(S.pplanned[p.i]?`<span class="pdone" title="Ajouté au planning">${ic('check',16,2.2)}</span>`:`<button class="btn btn-out btn-icon" data-pplan="${p.i}" title="Planifier une intervention" aria-label="Planifier : ${esc(p.plan)}">${ic('clock',18)}</button>`):''}</span>
    ${open?`<div class="prow-d">${predChart(p)}<dl><dt>Ce que l’on observe</dt><dd>${esc(p.obs)}</dd><dt>Confiance ${CONF[p.conf].toLowerCase()}</dt><dd>${esc(p.confWhy)}</dd><dt>Données utilisées</dt><dd>${esc(p.data)}</dd>${canPlan?`<dt>Intervention proposée</dt><dd>${esc(p.plan)}</dd>`:''}</dl></div>`:''}</div>`;}
function predSection(list,parc){if(!list.length)return'';
  const L=list.slice().sort((a,c)=>a.days-c.days),shown=parc&&!S.pAll?L.slice(0,3):L;
  const body=`<div class="plist2">${shown.map(p=>predRow(p,parc)).join('')}</div>${parc&&L.length>3&&S.offer>=3?`<button class="btn btn-ghost more" data-pall>${S.pAll?'Afficher moins':`Afficher les ${L.length-3} autres`}</button>`:''}`;
  return `<section class="card psec"><div class="card-b"><div class="ps-h">${offBadge(3)}<h3>${parc?'Pannes probables':'Panne probable sur ce bateau'}</h3><span class="muted">${L.length} · les plus proches en premier · estimations, pas des certitudes</span></div>
    ${S.offer>=3?body:`<div class="plock"><div class="plock-in" aria-hidden="true" inert>${body}</div><div class="plock-o"><b>${ic('sparkle',18)} Annoncez la panne avant votre client</b><span>L’IA lit les courbes des capteurs : ${L.length} panne${L.length>1?'s':''} probable${L.length>1?'s':''} ${parc?'sur votre parc':'sur ce bateau'} en ce moment.</span><button class="btn btn-pri" data-offers>Découvrir l’offre</button></div></div>`}</div></section>`;}
document.addEventListener('click',e=>{const o=e.target.closest('[data-popen]');if(o){const i=+o.dataset.popen;S.pOpen=S.pOpen===i?null:i;render();}});
/* ---- niveau 2 : l'assistant, analyse du jour ---- */
function aiSuggest(){const F=fleetB(),out=[];
  if(S.role==='commercial'){
    for(const b of F){const r=typeof salesRecos==='function'?salesRecos(b)[0]:null;if(r&&!S.sent[sentKey(b.id,r.k)]){out.push({id:'s'+b.id,t:`Proposer un ${PROD[r.k].n} à ${capW(b.owner)} (${b.name})`,why:r.why,data:'Capteurs installés, port, saison',acts:`<button class="btn btn-out" data-propose="${b.id}|${r.k}">Proposer au client</button>`});break;}}
  }
  const q=F.find(b=>V[b.id].quai===false&&V[b.id].battS<12);
  if(q){const v=V[q.id];out.push({id:'q'+q.id,t:`Appeler ${capW(q.owner)} pour ${q.name}`,why:`La prise de quai est débranchée ${(v.since||{}).quai||'depuis hier'} et la batterie de service est à ${nf(v.battS,1)} V. Sans courant, la pompe de cale peut s’arrêter d’ici demain.`,data:'Prise de quai, batterie de service, pompe de cale',
    acts:`<button class="btn btn-out" data-call="${q.id}|quai">${ic('phone',16)} Appeler</button><button class="btn btn-out" data-cmsg="${q.id}|quai">${ic('msg',16)} Envoyer un message</button>`});}
  const off=F.filter(b=>!online(b.id)&&!(S.gsent[b.id]&&S.gsent[b.id].seen));
  if(off.length){const b=off[0];out.push({id:'o'+b.id,t:`Envoyer le guide « boîtier hors ligne » à ${capW(b.owner)}`,why:`${off.map(x=>x.name).join(' et ')} n’envoie${off.length>1?'nt':''} plus de données. Le guide règle la plupart des cas sans déplacement.`,data:'Réseau du boîtier, dernier envoi',
    acts:`<button class="btn btn-out" data-gsend="${b.id}|off">${ic('book',16)} Envoyer le guide</button>`});}
  const back=typeof retItems==='function'?retItems().find(x=>x.back):null;
  if(back){out.push({id:'r'+back.id,t:`${back.b.name} est revenu au port à ${back.back} : à traiter`,why:`Relevé en mer : ${back.later.map(d=>`${d.n.toLowerCase()} ${d.main(V[back.id])}`).join(', ')}.`,data:'Position, capteurs relevés en mer',
    acts:`<a class="btn btn-out" href="#capteurs" data-capboat="${back.id}">Voir les capteurs</a>`});}
  return out.filter(x=>!S.aiSkip[x.id]).slice(0,3);}
let AI_SHOWN=false;
function aiCard(){const L=aiSuggest(),fn=PEOPLE_FN(),an=!AI_SHOWN;AI_SHOWN=true;
  const body=`<ol class="ail ${an?'anim':''}">${L.length?L.map((s,i)=>`<li class="ais"><span class="ain">${i+1}</span><div class="ait"><b>${esc(s.t)}</b><span>${esc(s.why)}</span><span class="aid">${ic('info',14)} Données utilisées : ${esc(s.data)}</span><div class="aia">${s.acts}<button class="btn btn-ghost" data-aiskip="${s.id}">Ignorer</button></div></div></li>`).join(''):'<li class="fempty">Rien d’urgent ce matin : le parc va bien.</li>'}</ol>`;
  return `<section class="dcard aic"><div class="aih">${offBadge(2)}<h2>Bonjour ${esc(fn)}, voici l’analyse du jour</h2><span class="muted">Préparée à 7 h avec les données de la nuit</span></div>
    ${S.offer>=2?body+`<div class="muted ainote">Suggestions de l’assistant, à vérifier avant d’agir.</div>`:`<div class="plock"><div class="plock-in" aria-hidden="true" inert>${body}</div><div class="plock-o"><b>${ic('sparkle',18)} Sachez quoi faire en premier, chaque matin</b><span>L’assistant croise les capteurs, les messages et le planning, puis vous propose les actions du jour.</span><button class="btn btn-pri" data-offers>Découvrir l’offre</button></div></div>`}</section>`;}
/* ---- présentation des offres ---- */
function renderOffers(){let el=document.getElementById('omodal');if(!el){el=document.createElement('div');el.id='omodal';document.body.appendChild(el);}
  if(!S.offerOpen){el.hidden=true;el.innerHTML='';document.body.style.overflow='';return;}
  el.hidden=false;document.body.style.overflow='hidden';
  const F=[['Capteurs, alertes, carte, suivi, guides clients',1],['Analyse du jour et actions conseillées',3],['Recommandations pour chaque bateau',3],['Pannes probables annoncées, avec la courbe et la confiance',3]];
  el.innerHTML=`<div class="pm-scrim" data-oclose></div><div class="pm ofm" role="dialog" aria-modal="true" aria-labelledby="omt">
    <div class="pm-h"><div><h3 id="omt">Les offres Seanapps</h3><div class="muted">Noms et tarifs provisoires</div></div><button class="btn btn-ghost btn-icon" data-oclose aria-label="Fermer" title="Fermer">${ic('x',18)}</button></div>
    <div class="pm-b"><div class="ofg">${OFFERS.map(([n,l,d])=>`<div class="ofc ${S.offer===n?'on':''}"><div class="ofc-h">${n>1?offBadge(n):'<span class="obadge">Seanapps Pro</span>'}<b>${l}</b><span class="muted">${d}</span></div>
      <ul>${F.map(([f,k])=>`<li class="${k<=n?'':'no'}">${ic(k<=n?'check':'x',16,2)} ${f}</li>`).join('')}</ul>
      ${S.offer===n?'<span class="chip c-grey">Votre offre</span>':n>S.offer?`<button class="btn btn-pri" data-ocall="${n}">Être recontacté</button>`:''}</div>`).join('')}</div>
      <p class="muted" style="margin:12px 0 0;font-size:14px">L’assistant et les prévisions sont des estimations à partir des données des capteurs, pas des certitudes.</p></div></div>`;}
document.addEventListener('click',e=>{const t=e.target;
  if(t.closest('[data-offers]')){e.preventDefault();S.offerOpen=true;renderOffers();return;}
  if(t.closest('[data-oclose]')&&S.offerOpen){S.offerOpen=false;renderOffers();return;}
  const oc=t.closest('[data-ocall]');if(oc){S.offerOpen=false;renderOffers();toast(`Demande envoyée : un conseiller vous présente « ${OFFERS.find(o=>o[0]===+oc.dataset.ocall)[1]} »`);return;}
  const sk=t.closest('[data-aiskip]');if(sk){S.aiSkip[sk.dataset.aiskip]=true;render();return;}
  if(t.closest('[data-pall]')){S.pAll=!S.pAll;render();return;}
  const pl=t.closest('[data-pplan]');if(pl&&!(LAB('auto')&&S.offer>=3)){const p=PRED[+pl.dataset.pplan];PLAN.push({d:'À fixer',b:p.id,t:p.plan,o:'IA',st:'warn'});S.pplanned[p.i]=true;render();toast(`Ajouté au planning de l’atelier : ${boat(p.id).name}`);return;}
  const pm=t.closest('[data-pmsg]');if(pm){e.preventDefault();e.stopPropagation();const p=PRED[+pm.dataset.pmsg],b=boat(p.id),fn=capW(b.owner||'').split(' ')[0];
    goTo('messages',()=>{const c=convFor(b);S.conv=c.id;S.mdraft={c:c.id,t:`Bonjour${fn&&!/\.$/.test(fn)?' '+fn:''}, ${p.msg}`,from:'IA : '+p.t};},()=>{const r=document.getElementById('reply');if(r)r.focus({preventScroll:true});return r;});}},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.offerOpen){S.offerOpen=false;renderOffers();}});
document.addEventListener('change',e=>{if(e.target.id==='tboffer'){S.offer=+e.target.value;try{localStorage.setItem('sp-offer',S.offer)}catch(_){}render();}});

/* prévisions « fondues » dans les bateaux (essai) ou en bloc ; choix gardé dans le navigateur */
S.pmode=(()=>{try{return localStorage.getItem('sp-pmode')||'fondu'}catch(e){return 'fondu'}})();
const pWhen=p=>p.when.startsWith('avant')?p.when:p.when.startsWith('≈')?'dans '+p.when:'d’ici '+p.when;
const predOf=id=>PRED.filter(p=>p.id===id).sort((a,c)=>a.days-c.days);
function predInline(id){const P=predOf(id)[0];if(!P)return'';
  if(S.offer<3)return `<button class="pinl is-lock" data-offers>${ic('sparkle',14)}<span>Une panne probable · <u>offre IA</u></span></button>`;
  return `<button class="pinl" data-pgo="${P.i}" title="Voir la prévision">${ic('sparkle',20)}<span><small>Prévu par l’IA</small><b class="is-${urg(P)}">${esc(P.short)} ${esc(pWhen(P))}</b></span>${ic('chev',16)}</button>`;}
function predBoat(id){const L=predOf(id);if(!L.length)return'';
  if(S.offer<3)return `<section class="blk pinb"><div class="pinb-h">${ic('sparkle',16)}<b>Panne probable</b><button class="btn btn-ghost" data-offers>Découvrir l’IA prédictive</button></div></section>`;
  return `<section class="blk pinb"><div class="pinb-h">${ic('sparkle',16)}<b>Prévu par l’IA</b><span class="muted">estimation, pas une certitude</span></div><div class="plist2">${L.map(p=>predRow(p,false)).join('')}</div></section>`;}
document.addEventListener('click',e=>{const t=e.target;
  const g=t.closest('[data-pgo]');if(g){e.preventDefault();e.stopPropagation();const p=PRED[+g.dataset.pgo];S.pOpen=p.i;goTo('capteurs',()=>{S.capBoat=p.id;},()=>document.querySelector('.pinb')||document.querySelector('.psec'));return;}
  const m=t.closest('[data-pmode]');if(m){S.pmode=m.dataset.pmode;try{localStorage.setItem('sp-pmode',S.pmode)}catch(_){}render();}},true);

/* ======================= Carte du parc v2 : la carte à gauche, tout le bateau choisi à droite ======================= */
S.pm.tab='vue';let PMHALO=null;
const URGL={crit:[4,'Urgent'],off:[3,'Boîtier hors ligne'],warn:[2,'À surveiller'],nogps:[1,'Rien d’urgent'],ok:[1,'Rien d’urgent']};
function pmSeries(id,k){const v=V[id]||{},s=SER[id]&&SER[id][k==='battS'?'batt':k];
  if(s&&s.length){const step=Math.max(1,Math.floor(s.length/28));return s.filter((_,i)=>i%step===0).slice(-28);}
  const base=k==='battS'?(v.battS||12.6):(v.hum||65),amp=k==='battS'?0.12:4,sd=seedOf(id+k);
  return Array.from({length:28},(_,i)=>+(base+amp*Math.sin((i+sd%7)/4*Math.PI/2)+((sd*(i+3))%7-3)*amp/12).toFixed(2));}
function miniTrend(id,k,lab,unit,dec,thr){const P=pmSeries(id,k),W=300,H=120,L=42,R=8,T=12,B=20,n=P.length,lo=Math.min(...P,thr??Infinity),hi=Math.max(...P),pd=(hi-lo)*0.15||1;
  const X=i=>L+i/(n-1)*(W-L-R),Y=v=>T+(hi+pd-v)/(hi-lo+2*pd)*(H-T-B),avg=P.reduce((a,b)=>a+b,0)/n,mx=P.indexOf(Math.max(...P)),mn=P.indexOf(Math.min(...P)),f=v=>nf(v,dec);
  const path=P.map((v,i)=>`${i?'L':'M'}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join('');
  return `<div class="mt"><div class="mt-h"><b>${lab}</b><span class="mt-v">${f(P[n-1])}<small>${unit}</small></span></div>
    <div class="mt-l"><span><i class="mt-avg"></i>moyenne ${f(avg)}</span><span>max ${f(P[mx])}</span><span>min ${f(P[mn])}</span></div>
    <svg viewBox="0 0 ${W} ${H}" class="mt-c" role="img" aria-label="${lab} sur 7 jours : moyenne ${f(avg)}${unit}, maximum ${f(P[mx])}${unit}, minimum ${f(P[mn])}${unit}">
      ${thr!=null?`<line x1="${L}" x2="${W-R}" y1="${Y(thr)}" y2="${Y(thr)}" class="lc-thr"/>`:''}
      <line x1="${L}" x2="${W-R}" y1="${Y(avg)}" y2="${Y(avg)}" class="mt-a"/>
      <path d="${path}L${X(n-1)},${H-B}L${X(0)},${H-B}Z" class="lc-a"/><path d="${path}" class="lc-l"/>
      <circle cx="${X(mx)}" cy="${Y(P[mx])}" r="4" class="mt-mx"/><circle cx="${X(mn)}" cy="${Y(P[mn])}" r="4" class="mt-mn"/>
      <text x="${L-6}" y="${Y(hi)+4}" text-anchor="end" class="lc-t">${f(hi)}</text><text x="${L-6}" y="${Y(lo)+4}" text-anchor="end" class="lc-t">${f(lo)}</text>
      ${['il y a 7 j','il y a 4 j','aujourd’hui'].map((t,i)=>`<text x="${[L,(L+W-R)/2,W-R][i]}" y="${H-4}" text-anchor="${['start','middle','end'][i]}" class="lc-t">${t}</text>`).join('')}</svg></div>`;}
function pmDetail(id){const x=pmData().find(y=>y.b.id===id);if(!x)return '<div class="fempty">Choisissez un bateau sur la carte.</div>';
  const b=x.b,v=V[id],g=x.g,u=URGL[x.st]||URGL.ok,P=S.offer>=3&&typeof predOf==='function'?predOf(id)[0]:null;
  if(S.pm.tab==='journal'){const J=typeof journal==='function'?journal(b):[];
    return `<div class="pmj">${J.length?`<ol class="jrnl">${J.map(e=>`<li class="is-${e[2]}"><span class="jd">${esc(e[0])}</span><span>${esc(e[1])}</span></li>`).join('')}</ol>`:'<div class="fempty">Rien dans le journal.</div>'}</div>`;}
  const fact=(l,val,st)=>val==null?'':`<li><span>${l}</span><b class="${st?'is-'+st:''}">${esc(String(val))}</b></li>`;
  const ds=k=>{const d=DEV.find(z=>z.k===k);return v[k]!==undefined&&d?[d.main(v),d.st(v)[0]]:[null];};
  const facts=[['Batterie de service',...ds('battS')],['Prise de quai',...ds('quai')],['Eau dans la cale',...ds('cale')],['Boîtier',`${v.gsm}/5 barres · ${v.lastSeen||'—'}`,online(id)?'':'warn'],
    ['Position',whereTxt(id)+(g.k==='off'?' · GPS non partagé':''),''],P?['Prévu par l’IA',`${P.short} ${pWhen(P)}`,urg(P)]:null].filter(Boolean);
  const ev=x.bad?`<section class="pmc pmev"><div class="pmc-h">${ic('alert',18)}<span>Ce qui se passe</span><span class="muted">${esc((v.since||{})[x.bad.k]||'récemment')}</span></div>
      <div class="pmev-t"><b>${esc(x.bad.n)} : ${esc(x.bad.main(v))}${ttlTag(id,x.bad.k)}</b>${stChip(x.st==='off'?'warn':x.st)}</div>
      <div class="pmlvl" aria-label="Niveau d’urgence : ${u[1]}"><span class="pmbars" aria-hidden="true">${[1,2,3,4,5].map(i=>`<i class="${i<=u[0]?'on is-'+x.st:''}"></i>`).join('')}</span><span>${u[1]}</span></div>
      <div class="pmev-b"><p>${esc(x.bad.s[1])}.${g.k==='sea'?' Le bateau est en mer.':''}</p><ul class="pmf">${facts.map(f=>fact(...f)).join('')}</ul></div>
      ${contactActs(id,x.bad.k)}</section>`
    :`<section class="pmc pmev"><div class="pmc-h">${ic('check',18)}<span>Ce qui se passe</span></div><div class="pmev-t"><b>Tout va bien</b>${stChip('ok')}</div><ul class="pmf">${facts.map(f=>fact(...f)).join('')}</ul></section>`;
  const keys=devicesOf(id).sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]]).slice(0,8);
  return `${ev}
    <section class="pmc"><div class="pmc-h">${ic('pulse',18)}<span>Tendances sur 7 jours</span></div><div class="mts">${miniTrend(id,'battS','Batterie de service',' V',2,11.8)}${v.hum!=null?miniTrend(id,'hum','Humidité cabine',' %',0,80):''}</div></section>
    <section class="pmc"><div class="pmc-h">${ic('grid',18)}<span>Mesures clés</span></div><div class="pmk">${keys.map(d=>`<a class="pmkt" href="#capteurs" data-gosen2="${id}|${d.k}">${sDot(d.k,v,d.s[0],34)}<span><span class="muted">${esc(d.n)}</span><b>${esc(d.main(v))}</b></span></a>`).join('')}</div>
      <div class="pmacts"><a class="btn btn-out" href="#capteurs" data-capboat="${id}">Tous ses capteurs</a><a class="btn btn-ghost" href="#bateaux" data-go-boat="${id}">Ouvrir la fiche</a></div></section>`;}
function pmHeadHTML(id){const x=pmData().find(y=>y.b.id===id);if(!x)return'';const v=V[id];
  return `<div class="pmh2"><label class="pmsel"><span class="sr">Bateau</span><select id="pmsel" class="bsel">${pmData().sort((a,c)=>PMO[a.st]-PMO[c.st]||a.b.name.localeCompare(c.b.name,'fr')).map(y=>`<option value="${y.b.id}" ${y.b.id===id?'selected':''}>${esc(y.b.name)} · ${PMS[y.st][0]}</option>`).join('')}</select></label>
    <span class="pmh-s">${stChip(boatState(id))}<span class="muted">Mis à jour ${esc(v.lastSeen||'—')}</span></span></div>
    <div class="pmloc"><div><small>Port</small><b>${esc(x.g.k==='sea'?'En mer':x.B.port.split(' · ')[0])}</b></div><div><small>Place</small><b>${esc(x.g.k==='off'?'Position non partagée':x.B.short)}</b></div><div><small>Modèle</small><b>${esc(x.b.model||'—')}</b></div></div>`;}
function parcMapHTML(){const D=pmData(),cnt=k=>parcCount(k);
  if(!S.pm.sel||!D.some(x=>x.b.id===S.pm.sel))S.pm.sel=(D.slice().sort((a,c)=>PMO[a.st]-PMO[c.st])[0]||{b:{}}).b.id;const id=S.pm.sel;
  return `<section class="card pm2"><div class="card-b">
    <div class="pmleg" role="group" aria-label="Légende et filtres par état">${Object.keys(PMS).map(k=>`<button class="fchip pmchip" data-pmf="${k}" aria-pressed="${!!S.pm.f[k]}">${pmSw(k)} ${PMS[k][0]} <span>${cnt(k)}</span>${S.pm.f[k]?'':'<span class="pmhid">masqué</span>'}</button>`).join('')}</div>
    <div class="pm2g"><div class="pm2l"><div id="pmhead">${pmHeadHTML(id)}</div>
        <div class="pmwrap pm2map"><div id="pmap" class="pmap" role="region" aria-label="Carte du parc : touchez un bateau"></div>
          <div class="pmctl"><button class="btn btn-out btn-icon" data-pmz="1" aria-label="Zoomer" title="Zoomer">${ic('plus',20)}</button><button class="btn btn-out btn-icon" data-pmz="-1" aria-label="Dézoomer" title="Dézoomer">${ic('minus',20)}</button><button class="btn btn-out btn-icon" data-pmz="0" aria-label="Recentrer sur les bateaux" title="Recentrer">${ic('target',20)}</button></div></div></div>
      <div class="pm2r"><div class="seg pmtabs" role="tablist">${[['vue','Vue d’ensemble'],['journal','Journal']].map(([k,l])=>`<button role="tab" aria-selected="${S.pm.tab===k}" aria-pressed="${S.pm.tab===k}" data-pmtab="${k}">${l}</button>`).join('')}</div>
        <div id="pmdet" class="pmdet">${pmDetail(id)}</div></div></div>
    <div class="muted" style="font-size:14px">${S.boats.length-D.length} bateaux ne sont pas sur la carte (sans boîtier ou sans position). Positions d’exemple.</div></div></section>`;}
function pmHalo(id){if(!PM||!window.L)return;if(PMHALO){try{PM.removeLayer(PMHALO)}catch(_){}PMHALO=null;}const m=PMK[id];if(!m)return;
  PMHALO=L.circleMarker(m.getLatLng(),{radius:30,stroke:false,fillColor:'#2a64e8',fillOpacity:.18,interactive:false}).addTo(PM);}
function pmSelect(id,fly){S.pm.sel=id;const d=document.getElementById('pmdet'),h=document.getElementById('pmhead');if(d){d.innerHTML=pmDetail(id);d.classList.remove('pmin');void d.offsetWidth;if(!RMm())d.classList.add('pmin');}if(h)h.innerHTML=pmHeadHTML(id);
  Object.entries(PMK).forEach(([k,m])=>{if(m._icon)m._icon.classList.toggle('sel',k===id);});
  if(PM&&PMK[id]){const go=()=>{PM.panTo(PMK[id].getLatLng());pmHalo(id);};if(fly)PMC.zoomToShowLayer(PMK[id],go);else pmHalo(id);}}
{const bp0=buildParcMap;buildParcMap=function(el){const first=!S.pm.c;bp0(el);if(S.pm.sel)setTimeout(()=>{if(first&&PMK[S.pm.sel]&&PMC){PMC.zoomToShowLayer(PMK[S.pm.sel],()=>{PM.setView(PMK[S.pm.sel].getLatLng(),Math.max(PM.getZoom(),14));pmHalo(S.pm.sel);});}Object.entries(PMK).forEach(([k,m])=>{if(m._icon)m._icon.classList.toggle('sel',k===S.pm.sel);});pmHalo(S.pm.sel);},50);};}
document.addEventListener('change',e=>{if(e.target.id==='pmsel')pmSelect(e.target.value,true);});
document.addEventListener('click',e=>{const t=e.target;
  const tb=t.closest('[data-pmtab]');if(tb){S.pm.tab=tb.dataset.pmtab;document.querySelectorAll('[data-pmtab]').forEach(b=>{b.setAttribute('aria-pressed',b===tb);b.setAttribute('aria-selected',b===tb);});const d=document.getElementById('pmdet');if(d)d.innerHTML=pmDetail(S.pm.sel);return;}
  const gs=t.closest('[data-gosen2]');if(gs){e.preventDefault();const [id,k]=gs.dataset.gosen2.split('|');goBoatSensor(id,k);}});

/* ======================= Carte du parc v3 : la carte prend tout l'écran, un panneau compact sur le bateau touché ======================= */
S.pm.sel=null;
/* recommandations pour un bateau : on croise ses capteurs, sa position, les prévisions et le planning */
function boatRecos(id){const b=boat(id),v=V[id]||{},g=gps(id),out=[],isCom=S.role==='commercial',canPlan=!isCom;
  const P=S.offer>=3&&typeof predOf==='function'?predOf(id)[0]:null;
  if(v.quai===false&&g.k!=='sea')out.push({sc:10,i:'plug',t:'Faire rebrancher la prise de quai',why:`Débranchée ${(v.since||{}).quai||'depuis hier'}${v.battS<12.2?`, batterie à ${nf(v.battS,1)} V : sans courant, la pompe de cale peut s’arrêter`:''}.`,a:`<button class="btn btn-out" data-call="${id}|quai">${ic('phone',16)} Appeler</button><button class="btn btn-ghost" data-cmsg="${id}|quai">${ic('msg',16)} Message</button>`});
  if(v.cale)out.push({sc:12,i:'droplet',t:g.k==='sea'?'Joindre le client en mer tout de suite':'Envoyer quelqu’un à bord',why:'De l’eau est détectée dans la cale : possible voie d’eau.',a:`<button class="btn btn-out" data-call="${id}|cale">${ic('phone',16)} Appeler</button>`});
  if(!online(id))out.push({sc:7,i:'sigoff',t:'Envoyer le guide « boîtier hors ligne »',why:`Plus de données ${(v.since||{}).gsm||'depuis ce matin'} (${v.gsm}/5 barres). Le client peut régler ça seul en 5 minutes.`,a:`<button class="btn btn-out" data-gsend="${id}|off">${ic('book',16)} Envoyer le guide</button>`});
  if(P)out.push({sc:8,i:'sparkle',t:`Anticiper : ${P.short.toLowerCase()} ${pWhen(P)}`,why:`${P.obs} Confiance ${CONF[P.conf].toLowerCase()}.`,a:canPlan?`<button class="btn btn-out" data-pplan="${P.i}">${ic('clock',16)} Planifier</button>`:`<button class="btn btn-out" data-pmsg="${P.i}">${ic('msg',16)} Prévenir</button>`});
  if(v.next!=null&&v.eh!=null&&v.next-v.eh<=10)out.push({sc:6,i:'gauge',t:`Planifier la révision ${v.next} h`,why:`Plus que ${v.next-v.eh} h moteur avant l’échéance.`,a:canPlan?`<a class="btn btn-out" href="#capteurs" data-capboat="${id}">Voir le moteur</a>`:''});
  if(v.hum>75)out.push({sc:5,i:'droplets',t:isCom?'Proposer un déshumidificateur':'Aérer le bateau au prochain passage',why:`Humidité cabine à ${nf(v.hum)} % : risque de moisissure.`,a:isCom?`<button class="btn btn-out" data-propose="${id}|opp|${encodeURIComponent('Déshumidificateur + hivernage surveillé')}">Proposer</button>`:''});
  if(g.k==='sea'&&typeof laterOf==='function'&&laterOf(id).length)out.push({sc:4,i:'anchor',t:'À voir au retour au port',why:`${laterOf(id).map(d=>d.n.toLowerCase()).join(', ')} : non urgent, le bateau est en mer.`,a:''});
  if(!out.length&&typeof techRecos==='function'&&!isCom){const r=techRecos(b)[0];if(r)out.push({sc:2,i:'target',t:`Conseiller un ${devName(r.k).toLowerCase()}`,why:r.obs+'.',a:`<button class="btn btn-ghost" data-ksig="${id}|${r.k}">Signaler au commercial</button>`});}
  return out.sort((a,c)=>c.sc-a.sc).slice(0,3);}
function pmPanel(id){const x=pmData().find(y=>y.b.id===id);if(!x)return'';const b=x.b,v=V[id],g=x.g,u=URGL[x.st]||URGL.ok,R=boatRecos(id);
  const where=whereTxt(id)+(g.k==='off'?' · GPS non partagé':'');
  const keys=devicesOf(id).sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]]).slice(0,6),k0=x.bad&&['battS','hum'].includes(x.bad.k)?x.bad.k:'battS';
  const recoBody=R.length?`<ol class="prc">${R.map(r=>`<li><span class="prc-i">${ic(r.i,16)}</span><div><b>${esc(r.t)}</b><span>${esc(r.why)}</span>${r.a?`<div class="prc-a">${r.a}</div>`:''}</div></li>`).join('')}</ol>`:'<div class="fempty">Rien à faire pour ce bateau.</div>';
  return `<div class="pp-h"><div class="pp-t"><b>${esc(b.name)}</b>${stChip(boatState(id))}</div><button class="btn btn-ghost btn-icon" data-ppclose aria-label="Fermer" title="Fermer">${ic('x',18)}</button></div>
    <div class="pp-s">${esc(b.model||'')} · ${esc(capW(b.owner))} · ${esc(where)} · mis à jour ${esc(v.lastSeen||'—')}</div>
    ${x.bad?`<div class="pp-al is-${x.st==='off'?'warn':x.st}"><span class="pmbars" aria-hidden="true">${[1,2,3,4,5].map(i=>`<i class="${i<=u[0]?'on is-'+x.st:''}"></i>`).join('')}</span><span><b>${esc(x.bad.n)} : ${esc(x.bad.main(v))}${ttlTag(id,x.bad.k)}</b> · ${esc(x.bad.s[1])}</span><span class="pp-u">${u[1]}</span></div>`:`<div class="pp-al is-ok">${ic('check',16)}<span><b>Tout va bien</b> · aucun capteur hors seuil</span></div>`}
    <section class="pp-sec"><div class="pp-sh">${offBadge(2)}<b>Recommandations</b></div>${S.offer>=2?recoBody:`<div class="plock"><div class="plock-in" aria-hidden="true" inert>${recoBody}</div><div class="plock-o"><span>L’assistant vous dit quoi faire pour ce bateau.</span><button class="btn btn-pri" data-offers>Découvrir l’offre</button></div></div>`}</section>
    <section class="pp-sec"><div class="pp-sh"><b>Mesures clés</b><a class="pp-lk" href="#capteurs" data-capboat="${id}">Tous les capteurs ${ic('chev',14)}</a></div>
      <div class="pp-k">${keys.map(d=>`<a href="#capteurs" data-gosen2="${id}|${d.k}"><span>${esc(d.n)}</span><b class="is-${d.s[0]}">${esc(d.main(v))}</b></a>`).join('')}</div>
      ${miniTrend(id,k0,k0==='battS'?'Batterie de service':'Humidité cabine',k0==='battS'?' V':' %',k0==='battS'?2:0,k0==='battS'?11.8:80)}</section>
    <div class="pp-f">${contactsOf(id).length?`<button class="btn btn-out" data-call="${id}|${x.bad?x.bad.k:''}">${ic('phone',16)} Appeler</button><button class="btn btn-out" data-cmsg="${id}|${x.bad?x.bad.k:''}">${ic('msg',16)} Message</button>`:''}<a class="btn btn-ghost" href="#bateaux" data-go-boat="${id}">Fiche</a></div>`;}
function parcMapHTML(){const D=pmData(),cnt=k=>parcCount(k);if(S.pm.sel&&!D.some(x=>x.b.id===S.pm.sel))S.pm.sel=null;
  return `<div class="pm3"><div id="pmap" class="pmap" role="region" aria-label="Carte du parc : touchez un bateau pour voir ses données"></div>
    <div class="pm3-top"><label class="pmsel"><span class="sr">Aller à un bateau</span><select id="pmsel" class="bsel"><option value="">Aller à un bateau…</option>${D.slice().sort((a,c)=>parcCmp({b:a.b,w:a.st},{b:c.b,w:c.st})).map(y=>`<option value="${y.b.id}" ${y.b.id===S.pm.sel?'selected':''}>${esc(y.b.name)} · ${PMS[y.st][0]}</option>`).join('')}</select></label>
      <div class="pmleg" role="group" aria-label="Légende et filtres par état">${Object.keys(PMS).map(k=>`<button class="fchip pmchip" data-pmf="${k}" aria-pressed="${!!S.pm.f[k]}">${pmSw(k)} ${PMS[k][0]} <span>${cnt(k)}</span></button>`).join('')}<span class="pmleg-i">${ic('pinoff',16)} GPS non partagé : à sa place au port</span>${(n=>n?`<span class="pmleg-i">${n} sans position : pas sur la carte</span>`:'')(withData().length+Object.keys(REALS).length-D.length)}</div></div>
    <div class="pmctl pm3-ctl"><button class="btn btn-out btn-icon" data-pmz="1" aria-label="Zoomer" title="Zoomer">${ic('plus',20)}</button><button class="btn btn-out btn-icon" data-pmz="-1" aria-label="Dézoomer" title="Dézoomer">${ic('minus',20)}</button><button class="btn btn-out btn-icon" data-pmz="0" aria-label="Recentrer sur les bateaux" title="Recentrer">${ic('target',20)}</button></div>
    <aside id="pmpanel" class="pp" ${S.pm.sel?'':'hidden'} aria-label="Bateau choisi">${S.pm.sel?pmPanel(S.pm.sel):''}</aside>
    ${S.pm.sel?'':'<div class="pm3-hint">Touchez un bateau sur la carte pour voir ses données et quoi faire.</div>'}</div>`;}
function pmSelect(id,fly){const p=document.getElementById('pmpanel'),h=document.querySelector('.pm3-hint');if(!id){S.pm.sel=null;if(p){p.hidden=true;p.innerHTML='';}if(PMHALO&&PM){try{PM.removeLayer(PMHALO)}catch(_){}PMHALO=null;}Object.values(PMK).forEach(m=>m._icon&&m._icon.classList.remove('sel'));return;}
  S.pm.sel=id;if(h)h.remove();if(p){p.innerHTML=pmPanel(id);p.hidden=false;p.classList.remove('pmin');void p.offsetWidth;if(!RMm())p.classList.add('pmin');p.scrollTop=0;}
  const sl=document.getElementById('pmsel');if(sl)sl.value=id;
  Object.entries(PMK).forEach(([k,m])=>{if(m._icon)m._icon.classList.toggle('sel',k===id);});
  if(PM&&PMK[id]){const go=()=>{const z=Math.max(PM.getZoom(),13);PM.setView(PMK[id].getLatLng(),z,{animate:!RMm()});if(window.innerWidth>900)PM.panBy([210,0],{animate:!RMm()});pmHalo(id);};if(fly)PMC.zoomToShowLayer(PMK[id],go);else go();}}
document.addEventListener('change',e=>{if(e.target.id==='pmsel'&&!e.target.value)pmSelect(null);},true);
document.addEventListener('click',e=>{if(e.target.closest('[data-ppclose]')){pmSelect(null);}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.pm.sel&&document.getElementById('pmpanel')&&!S.call&&!S.offerOpen)pmSelect(null);});

/* ======================= Carte du parc v4 : au clic, la fiche du bateau s'ouvre en grand à droite, la carte se range à gauche ======================= */
function pmPanel(id){const x=pmData().find(y=>y.b.id===id);if(!x)return'';const b=x.b,v=V[id],g=x.g,R=boatRecos(id),keep=S.pm.tab;S.pm.tab='vue';
  const where=whereTxt(id)+(g.k==='off'?' · GPS non partagé':'');
  const recoBody=R.length?`<ol class="prc">${R.map(r=>`<li><span class="prc-i">${ic(r.i,16)}</span><div><b>${esc(r.t)}</b><span>${esc(r.why)}</span>${r.a?`<div class="prc-a">${r.a}</div>`:''}</div></li>`).join('')}</ol>`:'<div class="fempty">Rien à faire pour ce bateau.</div>';
  const reco=`<section class="pmc pp-reco"><div class="pmc-h">${ic('sparkle',18)}<span>Recommandations</span>${offBadge(2)}</div>${S.offer>=2?recoBody:`<div class="plock"><div class="plock-in" aria-hidden="true" inert>${recoBody}</div><div class="plock-o"><span>L’assistant vous dit quoi faire pour ce bateau.</span><button class="btn btn-pri" data-offers>Découvrir l’offre</button></div></div>`}</section>`;
  const det=pmDetail(id);S.pm.tab=keep;const cut=det.indexOf('</section>')+10;
  return `<div class="pp-h"><div class="pp-t"><b>${esc(b.name)}</b>${stChip(boatState(id))}</div><a class="btn btn-ghost" href="#bateaux" data-go-boat="${id}">Ouvrir la fiche</a><button class="btn btn-ghost btn-icon" data-ppclose aria-label="Fermer et revenir à la carte" title="Fermer">${ic('x',18)}</button></div>
    <div class="pp-s">${esc(b.model||'')} · ${esc(capW(b.owner))} · ${esc(where)} · mis à jour ${esc(v.lastSeen||'—')}</div>
    <div class="pp-g">${det.slice(0,cut)}${reco}${det.slice(cut)}</div>`;}
function parcMapHTML(){const D=pmData(),cnt=k=>parcCount(k);if(S.pm.sel&&!D.some(x=>x.b.id===S.pm.sel))S.pm.sel=null;
  return `<div class="pm3 pm4 ${S.pm.sel?'is-open':''}"><div class="pm4-m"><div id="pmap" class="pmap" role="region" aria-label="Carte du parc : touchez un bateau pour voir ses données"></div>
    <div class="pm3-top"><label class="pmsel"><span class="sr">Aller à un bateau</span><select id="pmsel" class="bsel"><option value="">Aller à un bateau…</option>${D.slice().sort((a,c)=>parcCmp({b:a.b,w:a.st},{b:c.b,w:c.st})).map(y=>`<option value="${y.b.id}" ${y.b.id===S.pm.sel?'selected':''}>${esc(y.b.name)} · ${PMS[y.st][0]}</option>`).join('')}</select></label>
      <div class="pmleg" role="group" aria-label="Légende et filtres par état">${Object.keys(PMS).map(k=>`<button class="fchip pmchip" data-pmf="${k}" aria-pressed="${!!S.pm.f[k]}">${pmSw(k)} ${PMS[k][0]} <span>${cnt(k)}</span></button>`).join('')}<span class="pmleg-i">${ic('pinoff',16)} GPS non partagé : à sa place au port</span>${(n=>n?`<span class="pmleg-i">${n} sans position : pas sur la carte</span>`:'')(withData().length+Object.keys(REALS).length-D.length)}</div></div>
    <div class="pmctl pm3-ctl"><button class="btn btn-out btn-icon" data-pmz="1" aria-label="Zoomer" title="Zoomer">${ic('plus',20)}</button><button class="btn btn-out btn-icon" data-pmz="-1" aria-label="Dézoomer" title="Dézoomer">${ic('minus',20)}</button><button class="btn btn-out btn-icon" data-pmz="0" aria-label="Recentrer sur les bateaux" title="Recentrer">${ic('target',20)}</button></div>
    <div class="pm3-hint">Touchez un bateau sur la carte pour voir ses données et quoi faire.</div></div>
    <aside id="pmpanel" class="pp pp4" ${S.pm.sel?'':'hidden'} aria-label="Bateau choisi">${S.pm.sel?pmPanel(S.pm.sel):''}</aside></div>`;}
function pmFit(){if(PM)try{PM.invalidateSize({animate:false})}catch(_){}}
function pmSelect(id,fly){const p=document.getElementById('pmpanel'),w=document.querySelector('.pm4');
  if(!id){S.pm.sel=null;if(p){p.hidden=true;p.innerHTML='';}if(w)w.classList.remove('is-open');pmFit();if(PMHALO&&PM){try{PM.removeLayer(PMHALO)}catch(_){}PMHALO=null;}Object.values(PMK).forEach(m=>m._icon&&m._icon.classList.remove('sel'));return;}
  S.pm.sel=id;if(w)w.classList.add('is-open');pmFit();
  if(p){p.innerHTML=pmPanel(id);p.hidden=false;p.classList.remove('pmin');void p.offsetWidth;if(!RMm())p.classList.add('pmin');p.scrollTop=0;}
  const sl=document.getElementById('pmsel');if(sl)sl.value=id;
  Object.entries(PMK).forEach(([k,m])=>{if(m._icon)m._icon.classList.toggle('sel',k===id);});
  if(PM&&PMK[id]){const go=()=>{PM.setView(PMK[id].getLatLng(),Math.max(PM.getZoom(),14),{animate:!RMm()});pmHalo(id);};if(fly)PMC.zoomToShowLayer(PMK[id],go);else go();}}
{const bp4=buildParcMap;buildParcMap=function(el){bp4(el);setTimeout(pmFit,30);};}

/* ======================= Vue bateau v5 : courbes refaites + gestion complète des capteurs depuis la carte ======================= */
S.pp={tab:'vue',sk:'battS',per:'7j',open:null};
try{S.sset=JSON.parse(localStorage.getItem('sp-sset')||'{}')}catch(_){S.sset={}}
const STU={battS:[' V',2],battM:[' V',1],carb:[' %',0],eau:[' %',0],noires:[' %',0],sol:[' W',0],eh:[' h',0],hum:[' %',0],pres:[' hPa',0],gsm:[' / 5',0]};
const STH={battS:{v:11.8,st:.1,dir:'<'},battM:{v:12.2,st:.1,dir:'<'},carb:{v:15,st:5,dir:'<'},eau:{v:10,st:5,dir:'<'},noires:{v:80,st:5,dir:'>'},hum:{v:75,st:5,dir:'>'},pres:{v:1000,st:2,dir:'<'}};
const BOOLT={quai:['Branché','Débranché'],cale:['Sec','Eau détectée'],porte:['Fermée','Ouverte'],mvt:['Aucun mouvement','Mouvement'],fumee:['Pas de fumée','Fumée']};
const DJ5=['dim.','lun.','mar.','mer.','jeu.','ven.','sam.'];
const isNum=k=>!!STU[k],isBool=k=>!!BOOLT[k];
function sget(id,k){return Object.assign({thr:STH[k]?STH[k].v:null,on:true,pause:false},S.sset[id+'|'+k]||{});}
function sset(id,k,o){S.sset[id+'|'+k]=Object.assign(sget(id,k),o);try{localStorage.setItem('sp-sset',JSON.stringify(S.sset))}catch(_){}}
const SS5={};
/* série horaire sur 7 jours pour n'importe quel capteur (données d'exemple) */
function sSeries(id,k){const key=id+'|'+k;if(SS5[key])return SS5[key];const v=V[id]||{},N=NOWH+1,sd=seedOf(key),r=rng(sd),out=(s=>{s[s.length-1]=typeof v[k]==='number'?v[k]:s[s.length-1];return s});
  const trip=N-1-(40+sd%60),A=f=>Array.from({length:N},(_,i)=>f(i));let s;
  if(k==='battS'||k==='hum'||k==='pres'){s=serOf(id)[k==='battS'?'batt':k].slice(-N);}
  else if(k==='battM')s=out(A(i=>v.battM+.06*Math.sin(i/24*2*Math.PI)+(r()-.5)*.02));
  else if(k==='carb')s=out(A(i=>i<trip?Math.min(100,v.carb+7):i<trip+3?v.carb+7-(i-trip)*7/3:v.carb));
  else if(k==='eau')s=out(A(i=>v.eau+9*(1-i/(N-1))));
  else if(k==='noires')s=out(A(i=>Math.max(0,v.noires-11*(1-i/(N-1)))));
  else if(k==='eh')s=out(A(i=>i<trip?v.eh-2:i<trip+2?v.eh-2+(i-trip):v.eh));
  else if(k==='gsm')s=out(A(i=>Math.max(0,Math.min(5,v.gsm+((sd+i)%37===0?-2:(sd+i)%11===0?-1:0)))));
  else if(k==='sol'){const h0=new Date().getHours();s=A(i=>{const h=((h0-(N-1-i))%24+24)%24;return Math.max(0,Math.sin((h-7)/12*Math.PI))*(v.sol*1.6+40)*(.85+r()*.15)});}
  else if(isBool(k)){const bad=k==='quai'?v.quai===false:!!v[k],since=k==='quai'&&id==='b2'?CUT:N-1-(6+sd%20);
    s=A(i=>bad?(i>=since?1:0):(k==='porte'&&Math.abs(i-(N-1-(50+sd%40)))<2?1:0));}
  else s=A(()=>typeof v[k]==='number'?v[k]:0);
  return SS5[key]=s;}
function tLab(hAgo,withDay){const d=new Date(Date.now()-hAgo*36e5);return `${withDay?DJ5[d.getDay()]+' '+d.getDate()+' · ':''}${d.getHours()} h`;}
const LC5={};let LC5n=0;
/* la courbe : axes en HTML (texte toujours lisible), tracé en SVG, survol pour lire une valeur */
function lc5(id,k){const d=DEV.find(z=>z.k===k);if(!d)return'';const per=S.pp.per,step=per==='24h'?1:2,len=per==='24h'?25:169;
  const raw=sSeries(id,k).slice(-len),pts=[];for(let i=raw.length-1;i>=0;i-=step)pts.unshift(raw[i]);
  const n=pts.length,ago=j=>(n-1-j)*step,uid='c'+(++LC5n),perL=per==='24h'?'sur 24 h':'sur 7 jours';
  const xl=(per==='24h'?[24,18,12,6,0]:[168,112,56,0]).map(a=>[100-a/(len-1)*100,a===0?'maintenant':tLab(a,per!=='24h')]);
  const xs=`<div class="lc5-x">${xl.map(([p,t])=>`<span style="left:${p}%">${t}</span>`).join('')}</div>`;
  if(isBool(k)){const T=BOOLT[k],runs=[];pts.forEach((b,j)=>{const L=runs[runs.length-1];if(L&&L.b===b)L.e=j;else runs.push({b,s:j,e:j});});
    const ev=runs.filter(x=>x.b);
    return `<div class="lc5"><div class="lc5-h"><div><span class="lc5-v">${esc(d.main(V[id]))}</span><span class="muted">${perL}</span></div></div>
      <div class="lc5-strip" role="img" aria-label="${esc(d.n)} ${perL} : ${ev.length?ev.length+' fois « '+T[1]+' »':'toujours « '+T[0]+' »'}">${runs.map(x=>`<span class="${x.b?'is-bad':'is-ok'}" style="width:${(x.e-x.s+1)/n*100}%">${(x.e-x.s+1)/n>.16?esc(x.b?T[1]:T[0]):''}</span>`).join('')}</div>${xs}
      <ul class="lc5-ev">${ev.length?ev.map(x=>`<li>${ic('alert',14)}<span><b>${esc(T[1])}</b> · ${tLab(ago(x.s),true)} → ${x.e===n-1?'maintenant':tLab(ago(x.e),true)}</span></li>`).join(''):`<li>${ic('check',14)}<span>${esc(T[0])} pendant toute la période.</span></li>`}</ul></div>`;}
  const [u,dc]=STU[k]||['',1],f=x=>nf(x,dc),P=per==='24h'?pts:pts.map((x,j)=>(pts[Math.max(0,j-1)]+x+pts[Math.min(n-1,j+1)])/3);P[n-1]=pts[n-1];
  const cfg=sget(id,k),thr=STH[k]?cfg.thr:null;let lo=Math.min(...P),hi=Math.max(...P);
  const ms={battS:.4,battM:.4,carb:10,eau:10,noires:10,sol:40,eh:4,hum:6,pres:6,gsm:2}[k]||1;if(hi-lo<ms){const c=(hi+lo)/2;lo=c-ms/2;hi=c+ms/2;}
  const sp=hi-lo,thrIn=thr!=null&&thr>=lo-sp*1.2&&thr<=hi+sp*1.2;if(thrIn){lo=Math.min(lo,thr);hi=Math.max(hi,thr);}
  const pd=(hi-lo)*.12,yl=lo-pd,yh=hi+pd,Y=x=>(yh-x)/(yh-yl)*100,X=j=>j/(n-1)*100;
  const ticks=[hi,(hi+lo)/2,lo],avg=P.reduce((a,b)=>a+b,0)/n,mx=Math.max(...P),mn=Math.min(...P);
  const line=P.map((x,j)=>`${j?'L':'M'}${X(j).toFixed(2)},${Y(x).toFixed(2)}`).join('');
  const bad=thr!=null&&(STH[k].dir==='<'?pts[n-1]<thr:pts[n-1]>thr);
  LC5[uid]={P:pts,f:x=>f(x)+u,lab:j=>j===n-1?'maintenant':tLab(ago(j),true),Y:pts.map(Y)};
  return `<div class="lc5"><div class="lc5-h"><div><span class="lc5-v ${bad?'is-crit':''}">${f(pts[n-1])}<small>${u}</small></span><span class="muted">maintenant</span></div>
      <div class="lc5-s"><span>moyenne <b>${f(avg)}</b></span><span>min <b>${f(mn)}</b></span><span>max <b>${f(mx)}</b></span></div></div>
    <div class="lc5-b"><div class="lc5-y" aria-hidden="true">${ticks.map(t=>`<span style="top:${Y(t)}%">${f(t)}</span>`).join('')}</div>
      <div class="lc5-plot" data-lc5="${uid}" role="img" aria-label="${esc(d.n)} ${perL} : de ${f(pts[0])} à ${f(pts[n-1])}${u}, minimum ${f(mn)}, maximum ${f(mx)}${thr!=null?', seuil d’alerte '+f(thr)+u:''}">
        ${ticks.map(t=>`<i class="lc5-g" style="top:${Y(t)}%"></i>`).join('')}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${line}L100,100L0,100Z" class="lc5-a"/><path d="${line}" class="lc5-l" vector-effect="non-scaling-stroke"/></svg>
        ${thrIn?`<i class="lc5-t" style="top:${Y(thr)}%"></i><span class="lc5-tl" style="top:${Y(thr)}%">Seuil ${f(thr)}${u}</span>`:''}
        <i class="lc5-dot" style="left:100%;top:${Y(pts[n-1])}%"></i><i class="lc5-hl" hidden></i><i class="lc5-hd" hidden></i><span class="lc5-tip" hidden></span></div></div>${xs}
    ${thr!=null&&!thrIn?`<div class="lc5-n">Seuil d’alerte : ${f(thr)}${u}, loin des valeurs de la période.</div>`:''}</div>`;}
document.addEventListener('mousemove',e=>{const p=e.target.closest&&e.target.closest('.lc5-plot');document.querySelectorAll('.lc5-plot.is-hv').forEach(q=>{if(q!==p){q.classList.remove('is-hv');q.querySelectorAll('.lc5-hl,.lc5-hd,.lc5-tip').forEach(z=>z.hidden=true);}});
  if(!p)return;const D=LC5[p.dataset.lc5];if(!D)return;const r=p.getBoundingClientRect(),n=D.P.length,j=Math.max(0,Math.min(n-1,Math.round((e.clientX-r.left)/r.width*(n-1)))),x=j/(n-1)*100;
  p.classList.add('is-hv');const hl=p.querySelector('.lc5-hl'),hd=p.querySelector('.lc5-hd'),tp=p.querySelector('.lc5-tip');
  hl.hidden=hd.hidden=tp.hidden=false;hl.style.left=x+'%';hd.style.left=x+'%';hd.style.top=D.Y[j]+'%';
  tp.innerHTML=`<b>${D.f(D.P[j])}</b><span>${D.lab(j)}</span>`;tp.style.left=Math.max(12,Math.min(88,x))+'%';tp.style.top=Math.max(0,D.Y[j]-4)+'%';});
function ppDefK(id){const x=pmData().find(y=>y.b.id===id);if(x&&x.bad&&(isNum(x.bad.k)||isBool(x.bad.k)))return x.bad.k;return V[id]&&V[id].battS!=null?'battS':(devicesOf(id)[0]||{}).k;}
function ppSensors(id){const v=V[id],isCom=S.role==='commercial',D=devicesOf(id).sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]]),miss=DEV.filter(d=>v[d.k]===undefined);
  const row=d=>{const c=sget(id,d.k),o=S.pp.open===d.k,T=STH[d.k],[u,dc]=STU[d.k]||['',1];
    const flags=[c.pause?`${ic('clock',14)} En pause jusqu’à demain`:'',!c.on?`${ic('bell',14)} Alertes coupées`:''].filter(Boolean).join(' · ');
    return `<li class="sx ${o?'is-open':''}"><button class="sx-h ${ppSel(id,d.k)?'on':''}" data-ppsen="${d.k}" aria-expanded="${o}" aria-pressed="${ppSel(id,d.k)}">${sDot(d.k,v,d.s[0],36)}<span class="sx-n"><b>${esc(d.n)}</b><span>${esc(d.s[1])}${flags?' · '+flags:''}</span></span><span class="sx-v is-${d.s[0]}">${esc(d.main(v))}</span>${ic('chev',16)}</button>
      ${o?`<div class="sx-b"><p>${esc(d.what)}</p>${d.subs(v).length?`<ul class="pmf">${d.subs(v).map(([a,b])=>`<li><span>${esc(a)}</span><b>${esc(String(b))}</b></li>`).join('')}</ul>`:''}
        ${ppEx(id,d.k)}
        <div class="sx-set"><b>Réglages</b>
          <div class="sx-r"><span>Recevoir les alertes de ce capteur</span><span class="toggle" role="switch" tabindex="0" data-sson="${d.k}" aria-checked="${c.on}" aria-label="Recevoir les alertes de ${esc(d.n)}"></span></div>
          ${T?`<div class="sx-r"><span>Alerte ${T.dir==='<'?'sous':'au-dessus de'}</span>${isCom?`<b>${nf(c.thr,dc)}${u}</b>`:`<span class="sx-st"><button class="btn btn-out btn-icon" data-sthr="${d.k}|-1" aria-label="Baisser le seuil">${ic('minus',18)}</button><b aria-live="polite">${nf(c.thr,dc)}${u}</b><button class="btn btn-out btn-icon" data-sthr="${d.k}|1" aria-label="Monter le seuil">${ic('plus',18)}</button></span>`}</div>`:''}
          <div class="sx-a"><button class="btn btn-out" data-stest="${d.k}">${ic('pulse',16)} Tester le capteur</button><button class="btn btn-ghost" data-spause="${d.k}">${ic('clock',16)} ${c.pause?'Reprendre les alertes':'Mettre en pause 24 h'}</button></div></div></div>`:''}</li>`;};
  return `<section class="pmc"><div class="pmc-h">${ic('pulse',18)}<span>Capteurs installés</span><span class="muted">${D.length} capteurs · ${D.filter(d=>d.s[0]!=='ok').length} à surveiller</span></div><ul class="sxl">${D.map(row).join('')}</ul></section>
    ${miss.length?`<section class="pmc"><div class="pmc-h">${ic('plus',18)}<span>Capteurs à ajouter</span><span class="muted">pas encore sur ce bateau</span></div><ul class="sxm">${miss.map(d=>`<li><span class="sx-n"><b>${esc(d.n)}</b><span>${esc(d.what)}</span></span>${isCom?`<button class="btn btn-out" data-propose="${id}|opp|${encodeURIComponent('Capteur : '+d.n)}">Proposer</button>`:`<button class="btn btn-ghost" data-ksig="${id}|${d.k}">Signaler au commercial</button>`}</li>`).join('')}</ul></section>`:''}`;}
function pmPanel(id){const x=pmData().find(y=>y.b.id===id);if(!x)return'';const b=x.b,v=V[id],g=x.g,R=boatRecos(id),keep=S.pm.tab,D=devicesOf(id);S.pm.tab='vue';
  if(!D.some(d=>d.k===S.pp.sk))S.pp.sk=ppDefK(id);
  const where=whereTxt(id)+(g.k==='off'?' · GPS non partagé':'');
  const recoBody=R.length?`<ol class="prc">${R.map(r=>`<li><span class="prc-i">${ic(r.i,16)}</span><div><b>${esc(r.t)}</b><span>${esc(r.why)}</span>${r.a?`<div class="prc-a">${r.a}</div>`:''}</div></li>`).join('')}</ol>`:'<div class="fempty">Rien à faire pour ce bateau.</div>';
  const reco=`<section class="pmc pp-reco"><div class="pmc-h">${ic('sparkle',18)}<span>Recommandations</span>${offBadge(2)}</div>${S.offer>=2?recoBody:`<div class="plock"><div class="plock-in" aria-hidden="true" inert>${recoBody}</div><div class="plock-o"><span>L’assistant vous dit quoi faire pour ce bateau.</span><button class="btn btn-pri" data-offers>Découvrir l’offre</button></div></div>`}</section>`;
  const det=pmDetail(id);S.pm.tab=keep;const ev=det.slice(0,det.indexOf('</section>')+10),sd=DEV.find(z=>z.k===S.pp.sk);
  const per=`<div class="seg" role="group" aria-label="Période">${[['24h','24 h'],['7j','7 jours']].map(([k,l])=>`<button data-ppper="${k}" aria-pressed="${S.pp.per===k}">${l}</button>`).join('')}</div>`;
  const chart=`<section class="pmc pp-ch"><div class="pmc-h">${ic('pulse',18)}<span>${esc(sd?sd.n:'')}</span><span class="pp-chp">${per}</span></div>${lc5(id,S.pp.sk)}</section>`;
  const tiles=`<section class="pmc"><div class="pmc-h">${ic('grid',18)}<span>Mesures</span><span class="muted">touchez pour voir la courbe</span></div>
    <div class="pmk">${D.sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]]).slice(0,8).map(d=>`<button class="pmkt" data-ppsk="${d.k}" aria-pressed="${d.k===S.pp.sk}">${sDot(d.k,v,d.s[0],34)}<span><span class="muted">${esc(d.n)}</span><b>${esc(d.main(v))}</b></span></button>`).join('')}</div>
    <div class="pmacts"><button class="btn btn-out" data-pptab="cap">${ic('pulse',16)} Gérer les capteurs</button></div></section>`;
  const J=typeof journal==='function'?journal(b):[];
  const body=S.pp.tab==='cap'?`<div class="pp-one">${ppSensors(id)}</div>`
    :S.pp.tab==='jr'?`<div class="pp-one"><section class="pmc">${J.length?`<ol class="jrnl">${J.map(e=>`<li class="is-${e[2]}"><span class="jd">${esc(e[0])}</span><span>${esc(e[1])}</span></li>`).join('')}</ol>`:'<div class="fempty">Rien dans le journal.</div>'}</section></div>`
    :`<div class="pp-g">${ev}${reco}${chart}${tiles}</div>`;
  return `<div class="pp-h"><div class="pp-t"><b>${esc(b.name)}</b>${stChip(boatState(id))}</div><a class="btn btn-ghost" href="#bateaux" data-go-boat="${id}">Ouvrir la fiche</a><button class="btn btn-ghost btn-icon" data-ppclose aria-label="Fermer et revenir à la carte" title="Fermer">${ic('x',18)}</button></div>
    <div class="pp-s">${esc(b.model||'')} · ${esc(capW(b.owner))} · ${esc(where)} · mis à jour ${esc(v.lastSeen||'—')}</div>
    <div class="seg pp-tabs" role="tablist">${[['vue','Vue d’ensemble'],['cap',`Capteurs (${D.length})`],['jr','Journal']].map(([k,l])=>`<button role="tab" data-pptab="${k}" aria-selected="${S.pp.tab===k}" aria-pressed="${S.pp.tab===k}">${l}</button>`).join('')}</div>
    ${body}`;}
function ppRe(){const p=document.getElementById('pmpanel');if(!p||!S.pm.sel)return;const st=p.scrollTop;p.innerHTML=pmPanel(S.pm.sel);p.scrollTop=st;}
{const ps5=pmSelect;pmSelect=function(id,fly){if(id&&id!==S.pm.sel){S.pp.tab='vue';S.pp.open=null;S.pp.sk=ppDefK(id);}ps5(id,fly);};}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest||!t.closest('#pmpanel'))return;const id=S.pm.sel;let a;
  if(a=t.closest('[data-pptab]')){S.pp.tab=a.dataset.pptab;ppRe();document.getElementById('pmpanel').scrollTop=0;return;}
  if(a=t.closest('[data-ppsk]')){S.pp.sk=a.dataset.ppsk;ppRe();return;}
  if(a=t.closest('[data-ppper]')){S.pp.per=a.dataset.ppper;ppRe();return;}
  if(a=t.closest('[data-ppsen]')){ppSen(id,a.dataset.ppsen);return;}
  if(a=t.closest('[data-sson]')){const k=a.dataset.sson,on=!sget(id,k).on;sset(id,k,{on});ppRe();toast(on?'Alertes réactivées pour ce capteur':'Alertes coupées pour ce capteur');return;}
  if(a=t.closest('[data-sthr]')){const [k,s]=a.dataset.sthr.split('|'),T=STH[k],c=sget(id,k);sset(id,k,{thr:+(c.thr+(+s)*T.st).toFixed(2)});ppRe();return;}
  if(a=t.closest('[data-spause]')){const k=a.dataset.spause,p=!sget(id,k).pause;sset(id,k,{pause:p});ppRe();toast(p?'Alertes en pause jusqu’à demain':'Alertes reprises');return;}
  if(a=t.closest('[data-stest]')){const k=a.dataset.stest,d=DEV.find(z=>z.k===k);a.disabled=true;a.innerHTML=`${ic('clock',16)} Test en cours…`;setTimeout(()=>{toast(online(id)?`${d.n} a répondu : ${d.main(V[id])}`:'Pas de réponse : le boîtier est hors ligne');ppRe();},900);return;}
},true);
document.addEventListener('keydown',e=>{const t=e.target;if((e.key==='Enter'||e.key===' ')&&t.matches&&t.matches('#pmpanel [data-sson]')){e.preventDefault();t.click();}});

/* icônes capteurs : réseau mobile en barres, humidité, météo, satellites, eaux noires, fumée */
Object.assign(I,{
  signal:'<path d="M2 20h.01M7 20v-4M12 20v-8M17 20V8M22 4v16"/>',
  sig1:'<path d="M2 20h.01M7 20v-4"/><path d="M12 20v-8M17 20V8M22 4v16" opacity=".25"/>',
  sig2:'<path d="M2 20h.01M7 20v-4M12 20v-8"/><path d="M17 20V8M22 4v16" opacity=".25"/>',
  sig3:'<path d="M2 20h.01M7 20v-4M12 20v-8M17 20V8"/><path d="M22 4v16" opacity=".25"/>',
  sig0:'<path d="M2 20h.01"/><path d="M7 20v-4M12 20v-8M17 20V8M22 4v16" opacity=".25"/>',
  sigoff:'<path d="M2 20h.01M7 20v-4M12 20v-8"/><path d="M17 20V8M22 4v16" opacity=".25"/><path d="M3 3l18 18"/>',
  droplets:'<path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/>',
  cloudsun:'<path d="M12 2v2M4.93 4.93l1.41 1.41M20 12h2M19.07 4.93l-1.41 1.41M15.95 12.68a4 4 0 0 0-6.86-3.84"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z"/>',
  satellite:'<path d="M13 7 9 3 5 7l4 4M17 11l4 4-4 4-4-4M8 12l4 4 6-6-4-4ZM16 8l3-3M9 21a6 6 0 0 0-6-6"/>',
  toilet:'<path d="M7 12h13a1 1 0 0 1 1 1 5 5 0 0 1-5 5h-.6a.5.5 0 0 0-.42.77l1.54 2.46a.5.5 0 0 1-.42.77H5.4a.5.5 0 0 1-.42-.77L7 18"/><path d="M8 18a5 5 0 0 1-5-5V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8"/>',
  smoke:'<path d="M11 21c0-2.5 2-2.5 2-5M16 21c0-2.5 2-2.5 2-5M6 21c0-2.5 2-2.5 2-5"/><path d="M19 8l-.8 3a1.25 1.25 0 0 1-1.2 1H7a1.25 1.25 0 0 1-1.2-1L5 8"/><path d="M21 3a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a1 1 0 0 1 1-1z"/>'
});
const sigIc=n=>n<=0?'sig0':n===1?'sig1':n===2?'sig2':n<=4?'sig3':'signal';
/* un bateau absent de la carte n'ouvre pas une vue vide */
{const ps6=pmSelect;pmSelect=function(id,fly){if(id&&!pmData().some(x=>x.b.id===id))id=null;ps6(id,fly);};}

/* ======================= Suivi des alertes : qui s'en occupe (l'état du bateau reste celui des capteurs) ======================= */
const SU={pris:'Pris en charge',prevenu:'Client prévenu',prevu:'Intervention prévue'};
try{S.suivi=JSON.parse(localStorage.getItem('sp-suivi')||'null')}catch(_){S.suivi=null}
if(!S.suivi){const d=new Date(Date.now()+2*864e5);S.suivi={b2:{st:'prevenu',who:'Sami B.',at:Date.now()-20*6e4},b4:{st:'prevu',who:'Marc D.',at:Date.now()-3*36e5,date:d.toISOString().slice(0,10)}};}
const suSave=()=>{try{localStorage.setItem('sp-suivi',JSON.stringify(S.suivi))}catch(_){}};
const suMe=()=>(PEOPLE[S.role]||{n:'Moi'}).n;
const suIni=n=>n.split(/\s+/).map(x=>x[0]).join('').slice(0,2).toUpperCase();
function suAgo(t){const m=Math.round((Date.now()-t)/6e4);return m<1?'à l’instant':m<60?`il y a ${m} min`:m<24*60?`il y a ${Math.round(m/60)} h`:`le ${new Date(t).toLocaleDateString('fr-FR')}`;}
function suDate(s){const d=new Date(s+'T12:00');return `${DJ5[d.getDay()]} ${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}`;}
function suiviHTML(id){const s=S.suivi[id];
  if(!s)return `<div class="su" data-suid="${id}"><span class="su-none">${ic('user',16)} Personne ne s’en occupe</span><button class="btn btn-ghost su-take" data-sutake="${id}">Je m’en occupe</button></div>`;
  return `<div class="su is-on" data-suid="${id}"><span class="su-av" aria-hidden="true">${suIni(s.who)}</span><span class="su-t"><b>${SU[s.st]}${s.date?' '+suDate(s.date):''}</b><span>${esc(s.who)} · ${suAgo(s.at)}</span></span><button class="btn btn-ghost btn-icon" data-su="${id}" aria-label="Changer le suivi" title="Changer le suivi">${ic('edit',16)}</button></div>`;}
function suRefresh(id){document.querySelectorAll(`.su[data-suid="${id}"]`).forEach(el=>{el.outerHTML=suiviHTML(id);});
  document.querySelectorAll('.kcol').forEach(c=>{const f=c.querySelector('.kfree');if(f){const n=c.querySelectorAll('.su:not(.is-on)').length;f.textContent=n?`${n} sans suivi`:'tous suivis';}});}
function suSet(id,o){if(o)S.suivi[id]=Object.assign({who:suMe(),at:Date.now()},o);else delete S.suivi[id];suSave();suClose();suRefresh(id);
  toast(o?`Suivi : ${SU[o.st].toLowerCase()}${o.date?' '+suDate(o.date):''}`:'Suivi retiré');}
function suClose(){const m=document.getElementById('sumenu');if(m)m.remove();}
function suOpen(btn,id){suClose();const s=S.suivi[id]||{},r=btn.getBoundingClientRect(),t=new Date(Date.now()+864e5).toISOString().slice(0,10);
  const m=document.createElement('div');m.id='sumenu';m.className='sumenu';m.setAttribute('role','menu');m.dataset.id=id;
  m.innerHTML=`<b>Suivi de ${esc(boat(id).name)}</b>${['pris','prevenu'].map(k=>`<button role="menuitemradio" aria-checked="${s.st===k}" data-suset="${k}">${s.st===k?ic('check',16):'<i class="sumenu-i"></i>'} ${SU[k]}</button>`).join('')}
    <div class="sumenu-d"><label for="sudate">${SU.prevu} le</label><div><input type="date" id="sudate" value="${s.date||t}"><button class="btn btn-out" data-suset="prevu">Valider</button></div></div>
    ${S.suivi[id]?`<button role="menuitem" data-suset="">${ic('x',16)} Personne ne s’en occupe</button>`:''}`;
  document.body.appendChild(m);const w=m.offsetWidth,h=m.offsetHeight;
  m.style.left=Math.max(8,Math.min(innerWidth-w-8,r.right-w))+'px';m.style.top=(r.bottom+6+h>innerHeight?Math.max(8,r.top-h-6):r.bottom+6)+'px';
  (m.querySelector('[aria-checked="true"]')||m.querySelector('button')).focus();}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;let a;
  if(a=t.closest('[data-sutake]')){e.preventDefault();e.stopPropagation();suSet(a.dataset.sutake,{st:'pris'});return;}
  if(a=t.closest('[data-su]')){e.preventDefault();e.stopPropagation();const id=a.dataset.su;if(document.getElementById('sumenu')&&document.getElementById('sumenu').dataset.id===id)suClose();else suOpen(a,id);return;}
  const m=t.closest('#sumenu');if(m){e.stopPropagation();if(a=t.closest('[data-suset]')){const k=a.dataset.suset;if(!k)suSet(m.dataset.id,null);else if(k==='prevu'){const d=m.querySelector('#sudate').value;if(d)suSet(m.dataset.id,{st:'prevu',date:d});}else suSet(m.dataset.id,{st:k});}return;}
  if(t.closest('.su'))e.stopPropagation();
  suClose();},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.getElementById('sumenu')){e.stopPropagation();suClose();}},true);
{const pp7=pmPanel;pmPanel=function(id){const h=pp7(id),x=pmData().find(y=>y.b.id===id);if(!h||!x||x.st==='ok'||x.st==='nogps')return h;return h.replace('<div class="seg pp-tabs"',`<div class="pp-su">${suiviHTML(id)}</div><div class="seg pp-tabs"`);};}

/* « Comparer » : une liste déroulante au lieu de 10 boutons */
document.addEventListener('change',e=>{if(e.target.id!=='cmpsel')return;const k=e.target.value;if(!k){S.dev=null;render();return;}const b=document.createElement('button');b.dataset.dev=k;b.hidden=true;document.body.appendChild(b);b.click();b.remove();});
/* ======================= v41 · corrections : un seul état par bateau, place au port si GPS non partagé, « En mer » partout pareil ======================= */
/* un seul texte de position, partout */
function whereTxt(id){const B=berth(id);return atSea(id)?`En mer · place au retour : ${B.short}`:`${B.short} · ${B.port.split(' · ')[0]}`;}
/* place au port (ponton, puis numéro de place) : jamais un point GPS */
/* centre des pontons de chaque port (dans l'eau) et étendue */
const BERTHC=[[46.1458,-1.1693,0.0003,0.0005],[46.5022,-1.7926,0.0004,0.0009],[46.6932,-1.9398,0.0002,0.00025]];
function berthXY(B){const i=PORTS.indexOf(B.port),[la,lo,dl,dg]=BERTHC[i<0?0:i],np=Math.max(1,PONTONS.length-1);return [la+(((B.place-1)%12)/11-.5)*2*dl,lo+(B.pi/np-.5)*2*dg];}
/* un seul calcul de l'état : anyState (tous les capteurs du bateau), pour les 4 modes */
const parcCount=k=>withData().filter(b=>anyState(b.id)===k).length+Object.values(REALS).filter(R=>anyState(R.id)===k).length;
delete PMS.off;delete PMS.nogps;
function pmData(){return withData().filter(b=>!b.real).map(b=>{const g=gps(b.id),B=berth(b.id),st=anyState(b.id);
  const bad=devicesOf(b.id).filter(d=>d.s[0]!=='ok').sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]])[0];
  const [lat,lon]=g.k==='sea'||g.k==='port'?[g.lat,g.lon]:berthXY(B);
  return {b,st,g,lat,lon,bad,B,nogps:g.k==='off'};});}

/* ======================= v42 · Suivi du travail, capteur qui confirme, personne ne s'en occupe, aperçu IA, tournée, arrivées, ponton, compte à rebours ======================= */
SU.regle='Réglé';
const SUCOLS=[['a','À prendre'],['pris','Pris en charge'],['prevenu','Client prévenu'],['prevu','Intervention prévue'],['regle','Réglé']];
S.usort=(()=>{try{return localStorage.getItem('sp-usort')==='u'}catch(_){return false}})();
S.tour=new Set();S.inbox=[];S.tourTel=false;
const hm=d=>`${d.getHours()} h ${String(d.getMinutes()).padStart(2,'0')}`;
const fmtTel=t=>String(t).replace(/(\d{2})(?=\d)/g,'$1 ');
const pbTop=id=>V[id]?devicesOf(id).filter(d=>d.s[0]!=='ok').sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]])[0]:null;

/* ---- 7. problème commun sur un ponton : 3 bateaux du même ponton sans courant depuis 18 h (données d'exemple) ---- */
(()=>{const G={};withData().filter(b=>!b.real&&!atSea(b.id)&&online(b.id)).forEach(b=>{const B=berth(b.id),k=B.port+'|'+B.pi;(G[k]=G[k]||[]).push(b.id);});
  const ks=Object.keys(G).filter(k=>G[k].length>=3).sort((a,c)=>(c.endsWith('|5')?1:0)-(a.endsWith('|5')?1:0)||G[c].length-G[a].length);
  if(ks[0])G[ks[0]].slice(0,3).forEach(id=>{const v=V[id];v.since=v.since||{};if(v.quai!==false||!v.since.quai)v.since.quai='depuis 18 h';v.quai=false;});})();
function pontonGroups(){const G={};withData().forEach(b=>{if(atSea(b.id))return;const B=berth(b.id);
    devicesOf(b.id).filter(d=>d.s[0]!=='ok').forEach(d=>{const k=B.port+'|'+B.pi+'|'+d.k;(G[k]=G[k]||{port:B.port,pi:B.pi,ponton:B.ponton,k:d.k,n:d.n,ids:[]}).ids.push(b.id);});});
  return Object.values(G).filter(g=>g.ids.length>=3);}
const PGRP_HAS=(port,pi)=>pontonGroups().some(g=>g.port===port&&g.pi===pi);
function pgTxt(g){const L=g.ids.map(i=>(V[i].since||{})[g.k]||''),since=(L.sort((x,y)=>L.filter(z=>z===y).length-L.filter(z=>z===x).length)[0]||'').replace('depuis ','');
  return g.k==='quai'?`Ponton ${g.ponton} : ${g.ids.length} bateaux sans courant${since?' depuis '+since:''}, coupure probable du ponton`:`Ponton ${g.ponton} : ${g.ids.length} bateaux avec « ${g.n.toLowerCase()} » en même temps`;}
function pontonBanner(){const L=pontonGroups();if(!L.length)return'';
  return L.map(g=>`<section class="pgrp"><span class="pgrp-i">${ic('alert',20)}</span><div class="pgrp-t"><b>${esc(pgTxt(g))}</b><span class="muted">${esc(g.port)} · une seule alerte au lieu de ${g.ids.length}</span>
    <details><summary>Voir les ${g.ids.length} bateaux</summary><ul>${g.ids.map(id=>{const v=V[id],d=DEV.find(z=>z.k===g.k);return `<li><a href="#capteurs" data-capboat="${id}">${esc(boat(id).name)}</a> · ${esc(berth(id).short)} · ${esc(d.main(v))}</li>`;}).join('')}</ul></details></div>
    <button class="btn btn-out" data-capi="${esc(g.port)}">${ic('phone',16)} Appeler la capitainerie</button></section>`).join('');}

/* ---- 8. compte à rebours au rythme actuel (sans IA : simple pente des 12 dernières heures) ---- */
const TTL={battS:{to:10.5,dir:-1,w:'à plat',min:.004},battM:{to:11.8,dir:-1,w:'ne démarre plus',min:.004},hum:{to:85,dir:1,w:'moisissure',min:.03},noires:{to:100,dir:1,w:'plein',min:.02},eau:{to:0,dir:-1,w:'vide',min:.02},carb:{to:0,dir:-1,w:'vide',min:.05}};
function ttlH(id,k){const v=V[id];if(!v||v[k]==null)return Infinity;
  if(k==='eh'){if(v.next==null)return Infinity;const rem=v.next-v.eh;if(rem>10)return Infinity;return rem/(3+seedOf(id)%4)*168;}
  const T=TTL[k];if(!T)return Infinity;const s=sSeries(id,k),n=s.length,w=Math.min(12,n-1),sl=(s[n-1]-s[n-1-w])/w;
  if(sl*T.dir<T.min)return Infinity;const h=(T.to-v[k])/sl;return h>0&&h<24*30?h:Infinity;}
function ttlTxt(id,k){const h=ttlH(id,k);if(!isFinite(h))return'';
  if(k==='eh'){const w=Math.max(1,Math.round(h/168));return `révision dans ${w} semaine${w>1?'s':''} environ`;}
  return `${TTL[k].w} dans ${h<48?Math.max(1,Math.round(h))+' h':Math.round(h/24)+' jours'} environ`;}
const ttlTag=(id,k)=>{const t=ttlTxt(id,k);return t?` · <span class="ttl">${ic('clock',14)} ${t}</span>`:'';};
const ttlMin=id=>V[id]?Math.min(Infinity,...devicesOf(id).filter(d=>d.s[0]!=='ok').map(d=>ttlH(id,d.k))):Infinity;

/* ---- 3. personne ne s'en occupe depuis plus de 24 h ---- */
function pbAge(id){const s=seedOf(id+'|age');return s%5===0?26+s%46:2+s%20;}
const pbAgeTxt=id=>{const h=pbAge(id);return h<24?`${h} h`:`${Math.floor(h/24)} jour${h>=48?'s':''}`;};
const orphH=id=>V[id]&&anyState(id)!=='ok'&&!S.suivi[id]?pbAge(id):0;
const orphTxt=id=>{const n=Math.floor(orphH(id)/24);return `Personne ne s’en occupe depuis ${n} jour${n>1?'s':''}`;};
const orphTag=id=>orphH(id)>24?`<span class="su-orph">${ic('alert',14)} ${orphTxt(id)}</span>`:'';
/* un seul ordre pour tous les modes : d'abord les problèmes sans personne, puis le plus urgent (si choisi), puis la gravité */
function parcCmp(a,c){const oa=orphH(a.b.id)>24,oc=orphH(c.b.id)>24;if(oa!==oc)return oa?-1:1;
  if(S.usort){const ta=ttlMin(a.b.id),tc=ttlMin(c.b.id);if(ta!==tc)return ta<tc?-1:1;}
  return (RANK[a.w]??3)-(RANK[c.w]??3)||a.b.name.localeCompare(c.b.name,'fr');}
function suiviHTML(id){const s=S.suivi[id];
  if(!s){const o=orphH(id)>24;return `<div class="su ${o?'is-orph':''}" data-suid="${id}"><span class="su-none">${ic(o?'alert':'user',16)} ${o?orphTxt(id):'Personne ne s’en occupe'}</span><button class="btn ${o?'btn-out':'btn-ghost'} su-take" data-sutake="${id}">Je m’en occupe</button></div>`;}
  return `<div class="su is-on" data-suid="${id}"><span class="su-av" aria-hidden="true">${suIni(s.who)}</span><span class="su-t"><b>${SU[s.st]}${s.date&&s.st==='prevu'?' '+suDate(s.date):''}</b><span>${esc(s.who)} · ${suAgo(s.at)}</span></span><button class="btn btn-ghost btn-icon" data-su="${id}" aria-label="Changer le suivi" title="Changer le suivi">${ic('edit',16)}</button></div>`;}
function orphCard(){const L=withData().filter(b=>orphH(b.id)>24).sort((a,c)=>orphH(c.id)-orphH(a.id));if(!L.length)return'';
  return `<section class="card orc"><div class="card-b"><div class="orc-h">${ic('alert',20)}<h3>Personne ne s’en occupe</h3><span class="muted">${L.length} problème${L.length>1?'s':''} sans prise en charge depuis plus de 24 h</span></div>
    <ul class="orl">${L.map(b=>{const t=pbTop(b.id);return `<li><span class="orl-t"><b>${esc(b.name)}</b><span>${t?esc(t.n+' : '+t.main(V[b.id])):''}</span></span><span class="su-orph">${orphTxt(b.id)}</span><button class="btn btn-out" data-sugo="${b.id}">Ouvrir le suivi</button></li>`;}).join('')}</ul></div></section>`;}

/* ---- notifications dans l'app ---- */
function notify(n){n.at=Date.now();S.inbox.unshift(n);let st=document.getElementById('nstack');if(!st){st=document.createElement('div');st.id='nstack';st.setAttribute('aria-live','polite');document.body.appendChild(st);}
  const el=document.createElement('div');el.className='ntf';
  el.innerHTML=`<span class="ntf-i">${ic(n.i||'bell',18)}</span><div class="ntf-t"><b>${esc(n.t)}</b><span>${esc(n.b)}</span>${n.who?`<small>Notification pour ${esc(n.who)}</small>`:''}${n.take?`<button class="btn btn-out" data-sutake="${n.take}">Je m’en occupe</button>`:''}</div><button class="btn btn-ghost btn-icon" data-ntfx aria-label="Fermer la notification">${ic('x',16)}</button>`;
  st.prepend(el);setTimeout(()=>el.remove(),15000);}
function vNotifs(){return `<div class="top"><div class="h1">Notifications</div></div><div class="wrap"><section class="card"><div class="card-b">${S.inbox.length?`<ul class="nlist">${S.inbox.map(n=>`<li><span class="ntf-i">${ic(n.i||'bell',18)}</span><div class="ntf-t"><b>${esc(n.t)}</b><span>${esc(n.b)}</span><small>${n.who?'Pour '+esc(n.who)+' · ':''}${suAgo(n.at)}</small></div></li>`).join('')}</ul>`:'<div class="fempty">Rien pour l’instant. Les notifications arrivent ici quand un capteur confirme une réparation ou qu’un bateau rentre au port.</div>'}</div></section></div>`;}

/* ---- 1 et 2. mode Suivi : colonnes de prise en charge, le capteur confirme la réparation ---- */
const NORM={battS:v=>{v.battS=12.7;v.soc=Math.max(v.soc||0,88);if(v.soh<70)v.soh=98;},battM:v=>{v.battM=12.7},quai:v=>{v.quai=true},cale:v=>{v.cale=false},hum:v=>{v.hum=62},gsm:v=>{v.gsm=4;v.lastSeen='à l’instant'},noires:v=>{v.noires=8},carb:v=>{v.carb=70},eau:v=>{v.eau=90},eh:v=>{v.next=v.eh+100},porte:v=>{v.porte=false},mvt:v=>{v.mvt=false},fumee:v=>{v.fumee=false}};
const PROOF={battS:'batterie rechargée',battM:'batterie moteur rechargée',quai:'prise rebranchée',cale:'cale sèche',hum:'humidité redevenue normale',gsm:'boîtier de nouveau en ligne',noires:'réservoir vidé',carb:'réservoir rempli',eau:'réservoir rempli',eh:'révision enregistrée',porte:'porte fermée',mvt:'plus de mouvement à bord',fumee:'plus de fumée'};
function suKey(id){const s=S.suivi[id];if(s&&!s.k){const t=pbTop(id);if(t){s.k=t.k;suSave();}}return s&&s.k||(pbTop(id)||{}).k;}
function suWatch(){Object.entries(S.suivi).forEach(([id,s])=>{if(s.st!=='prevenu'&&s.st!=='prevu')return;const k=suKey(id),d=DEV.find(z=>z.k===k);
  if(!d||!V[id]||V[id][k]===undefined||d.st(V[id])[0]!=='ok')return;
  const t=hm(new Date());S.suivi[id]=Object.assign({},s,{st:'regle',k,at:Date.now(),proof:`Le capteur confirme : ${PROOF[k]||'valeur normale'} à ${t}`});suSave();
  notify({i:'check',t:`${boat(id).name} : réglé`,b:`Le capteur confirme : ${PROOF[k]||'valeur normale'} à ${t}.`,who:s.who});});}
function suItems(){const ids=new Set();withData().forEach(b=>{if(anyState(b.id)!=='ok')ids.add(b.id);});Object.keys(S.suivi).forEach(id=>{if(V[id])ids.add(id);});
  return [...ids].map(id=>({id,b:boat(id),w:anyState(id),c:S.suivi[id]?S.suivi[id].st:'a'}));}
function suCard(x){const id=x.id,b=x.b,v=V[id],s=S.suivi[id],k=suKey(id),d=DEV.find(z=>z.k===k),o=x.c==='a'&&orphH(id)>24,nm=esc(b.name);
  const prob=d&&v[k]!==undefined?`<b class="lval st-${x.c==='regle'?'ok':d.st(v)[0]}">${esc(d.n)} : ${esc(d.main(v))}</b>${x.c!=='regle'&&ttlTxt(id,k)?`<span class="ttl">${ic('clock',14)} ${ttlTxt(id,k)}</span>`:''}`:'<span class="muted">—</span>';
  const who=s?`<span class="su-av" aria-hidden="true">${suIni(s.who)}</span><span>${esc(s.who)} · ${x.c==='regle'?'réglé '+suAgo(s.at):'depuis '+suAgo(s.at).replace('il y a ','')}</span>`
    :o?`<span class="su-orph">${ic('alert',14)} ${orphTxt(id)}</span>`:`<span class="muted">Personne · problème depuis ${pbAgeTxt(id)}</span>`;
  const next={a:`<button class="btn ${o?'btn-out':'btn-ghost'}" data-sumv="${id}|pris">Je m’en occupe</button>`,
    pris:`<button class="btn btn-ghost" data-sumv="${id}|prevenu">${ic('msg',16)} Client prévenu</button>${contactsOf(id).length?`<button class="btn btn-ghost btn-icon" data-call="${id}|${k||''}" aria-label="Appeler le client" title="Appeler le client">${ic('phone',16)}</button>`:''}`,
    prevenu:`<button class="btn btn-ghost" data-sumv="${id}|prevu">${ic('clock',16)} Planifier l’intervention</button>`,
    prevu:`<span class="su-when">${ic('clock',14)} ${s&&s.date?suDate(s.date):'à fixer'}</span><button class="btn btn-ghost" data-sumv="${id}|regle">${ic('check',16)} Marquer réglé</button>`,
    regle:`<span class="su-proof">${ic('check',16)} ${esc(s&&s.proof||'Réglé')}</span>`}[x.c];
  const watch=(x.c==='prevenu'||x.c==='prevu')&&d?`<div class="su-watch"><span>${ic('eye',14)} Le capteur confirmera la réparation</span><button class="su-sim" data-susim="${id}">Simuler le retour à la normale</button></div>`:'';
  return `<article class="sucard ${o?'is-orph':''} ${x.c==='regle'?'is-done':''}" draggable="true" data-sucard="${id}" aria-label="${nm}">
    <div class="sucard-h"><a class="kname" href="#capteurs" data-capboat="${id}">${nm}</a><label class="sumove"><span class="sr">Déplacer ${nm} vers</span><select data-sumove="${id}">${SUCOLS.map(([c,l])=>`<option value="${c}" ${c===x.c?'selected':''}>${c===x.c?l:'Déplacer vers : '+l}</option>`).join('')}</select></label></div>
    <div class="su-p">${prob}</div><div class="su-who">${who}</div>${watch}<div class="su-next">${next}</div></article>`;}
function arrivals(){const L=retItems().filter(x=>!x.back).map(x=>{const s=seedOf(x.id),h=15+s%4,m=(s*13)%60;return {...x,eta:h*60+m,etaT:`${h} h ${String(m).padStart(2,'0')}`};}).sort((a,c)=>a.eta-c.eta);
  if(!L.length)return'';
  return `<section class="arr"><div class="arr-h">${ic('anchor',18)}<b>Les arrivées du jour</b><span class="muted">bateaux en mer avec un point à voir au retour, par heure de retour estimée</span></div>
    <ol class="arr-l">${L.map(x=>{const B=berth(x.id),v=V[x.id];return `<li><span class="arr-e"><b>${x.etaT}</b><small>retour estimé</small></span><span class="arr-t"><b>${esc(x.b.name)}</b><span>${x.later.map(d=>`${esc(d.n)} : ${esc(d.main(v))}`).join(' · ')}</span><span class="muted">${esc(B.port.split(' · ')[0])} · ${esc(B.short)}</span></span><button class="su-sim" data-arrsim="${x.id}">Simuler l’arrivée</button></li>`;}).join('')}</ol></section>`;}
function suiviBoard(){const L=suItems().sort(parcCmp);
  return `${arrivals()}<div class="suboard">${SUCOLS.map(([c,l])=>{const C=L.filter(x=>x.c===c);
    return `<section class="sucol" data-sucol="${c}" aria-label="${l}"><div class="sucol-h"><b>${l}</b>${c==='a'&&C.some(x=>orphH(x.id)>24)?`<span class="su-orph sm">${C.filter(x=>orphH(x.id)>24).length} sans personne +24 h</span>`:''}<span class="kn">${C.length}</span></div>
      <div class="sucol-b">${C.map(suCard).join('')||`<p class="muted kempty">${c==='regle'?'Rien de réglé pour l’instant':'Aucun bateau'}</p>`}</div></section>`;}).join('')}</div>`;}
function suMove(id,c){const s=S.suivi[id],k=suKey(id);if((s?s.st:'a')===c)return;
  if(c==='a')delete S.suivi[id];
  else{const o={st:c,who:s&&s.who||suMe(),at:Date.now(),k};if(c==='prevu')o.date=s&&s.date||new Date(Date.now()+864e5).toISOString().slice(0,10);if(c==='regle')o.proof=`Marqué réglé par ${suMe()}`;S.suivi[id]=o;}
  suSave();render();toast(`${boat(id).name} : ${SUCOLS.find(x=>x[0]===c)[1]}`);}

/* ---- 5. tournée au port ---- */
const KIT={battS:'Chargeur de batterie, multimètre',battM:'Booster de démarrage',quai:'Rallonge de quai 16 A, testeur de prise',cale:'Pompe de cale portable, lampe',hum:'Déshumidificateur',gsm:'Antenne GSM de rechange',noires:'Pompe de vidange',carb:'Jerrican',eau:'Tuyau d’eau',eh:'Kit révision (huile, filtres)',porte:'Clés du bateau',mvt:'Clés du bateau',fumee:'Extincteur',sol:'Multimètre'};
function tourBar(){let el=document.getElementById('tbar');const on=route()==='capteurs'&&S.tour.size>0&&!document.getElementById('tourm');
  if(!on){if(el)el.remove();return;}if(!el){el=document.createElement('div');el.id='tbar';el.setAttribute('role','region');el.setAttribute('aria-label','Tournée');document.body.appendChild(el);}
  const ports=[...new Set([...S.tour].map(id=>berth(id).port.split(' · ')[0]))];
  el.innerHTML=`<span><b>${S.tour.size} bateau${S.tour.size>1?'x':''}</b> pour la tournée · ${esc(ports.join(', '))}</span><button class="btn btn-pri" data-tgo>${ic('pin',16)} Préparer la tournée</button><button class="btn btn-ghost" data-tclear>Vider</button>`;}
function tourPlan(stops,port){const T=S.tourTel||innerWidth<600,W=T?360:640,H=T?260:300,qy=44,np=PONTONS.length,X=pi=>(T?100:120)+pi*((W-(T?120:160))/(np-1)),Y=pl=>qy+22+(Math.ceil(pl/2)-1)/11*(H-qy-56),SX=(pi,pl)=>X(pi)+(pl%2?-12:12);
  const grp=pontonGroups().filter(g=>g.port===port);let pts=[[44,qy]],prev=null;
  stops.forEach(s=>{const B=s.B;if(prev===null||prev.pi!==B.pi){if(prev)pts.push([X(prev.pi),qy]);pts.push([X(B.pi),qy]);}pts.push([X(B.pi),Y(B.place)]);prev=B;});if(prev)pts.push([X(prev.pi),qy]);pts.push([44,qy]);
  let g=`<rect x="0" y="0" width="${W}" height="${qy}" class="tp-quai"/><rect x="8" y="8" width="72" height="28" rx="6" class="tp-capi"/><text x="44" y="27" text-anchor="middle" class="tp-t">Départ</text>`;
  [...PONTONS].forEach((p,i)=>{const hl=grp.some(x=>x.pi===i);g+=`${hl?`<rect x="${X(i)-30}" y="${qy-2}" width="60" height="${H-qy-20}" rx="8" class="tp-grp"/>`:''}<rect x="${X(i)-3}" y="${qy}" width="6" height="${H-qy-36}" class="tp-pont"/><text x="${X(i)}" y="${H-8}" text-anchor="middle" class="tp-l">${S.tourTel||innerWidth<600?p:'Ponton '+p}</text>`;});
  g+=`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" class="tp-path"/>`;
  stops.forEach((s,i)=>{const x=SX(s.B.pi,s.B.place),y=Y(s.B.place);g+=`<circle cx="${x}" cy="${y}" r="12" class="tp-stop st-${s.w}"/><text x="${x}" y="${y+5}" text-anchor="middle" class="tp-n">${i+1}</text>`;});
  return `<svg class="tplan" viewBox="0 0 ${W} ${H}" role="img" aria-label="Plan du port de ${esc(port)} : tracé à pied depuis la capitainerie, ${stops.length} arrêts">${g}</svg>`;}
function tourHTML(){const all=[...S.tour].filter(id=>V[id]).map(id=>({id,b:boat(id),B:berth(id),w:anyState(id),sea:atSea(id),t:pbTop(id)}));
  const sea=all.filter(x=>x.sea),byPort={};all.filter(x=>!x.sea).forEach(x=>{(byPort[x.B.port]=byPort[x.B.port]||[]).push(x);});
  const item=(x,n)=>{const c=contactsOf(x.id)[0],v=V[x.id];return `<li class="tour-i">${n?`<span class="tour-n">${n}</span>`:`<span class="tour-n is-sea">${ic('anchor',14)}</span>`}<div><b>${esc(x.b.name)}</b> <span class="tour-pl">${esc(x.B.short)}</span>${x.sea?' <span class="chip c-blue">Au retour</span>':''}
      <div>${x.t?`${esc(x.t.n)} : <b>${esc(x.t.main(v))}</b>${ttlTag(x.id,x.t.k)}`:'Contrôle de routine'}</div>
      <div class="tour-k">${ic('clip',14)}<span>À prendre : ${esc(x.t&&KIT[x.t.k]||'Rien de spécial')}</span></div>
      ${c?`<div class="tour-c">${ic('user',14)}<span>${esc(c.n)} ·</span><a href="#" data-call="${x.id}|${x.t?x.t.k:''}">${fmtTel(c.tel)}</a></div>`:''}</div></li>`;};
  const ports=Object.keys(byPort);
  return `${ports.length>1?`<p class="tour-w">${ic('info',16)} Bateaux de ${ports.length} ports : une tournée par port.</p>`:''}
    ${ports.map(p=>{const L=byPort[p].sort((a,c)=>a.B.pi-c.B.pi||a.B.place-c.B.place);return `<section class="tour-p"><h4>${esc(p)} · ${L.length} arrêt${L.length>1?'s':''}, départ capitainerie</h4>${tourPlan(L,p)}<ol class="tour-l">${L.map((x,i)=>item(x,i+1)).join('')}</ol></section>`;}).join('')}
    ${sea.length?`<section class="tour-p"><h4>Au retour (bateaux en mer)</h4><ol class="tour-l">${sea.map(x=>item(x,0)).join('')}</ol></section>`:''}`;}
function tourOpen(){let el=document.getElementById('tourm');if(!el){el=document.createElement('div');el.id='tourm';document.body.appendChild(el);}
  const d=new Date();el.innerHTML=`<div class="pm-scrim" data-tclose></div><div class="tour-m ${S.tourTel?'is-tel':''}" role="dialog" aria-modal="true" aria-labelledby="tourt">
    <div class="tour-h"><div><h3 id="tourt">Tournée au port</h3><span class="muted">${S.tour.size} bateau${S.tour.size>1?'x':''} · ${DJ5[d.getDay()]} ${d.toLocaleDateString('fr-FR')} · ordre des pontons</span></div>
      <div class="tour-a"><div class="seg" role="group" aria-label="Affichage"><button data-ttel="0" aria-pressed="${!S.tourTel}">Écran</button><button data-ttel="1" aria-pressed="${S.tourTel}">Téléphone</button></div><button class="btn btn-out" data-tprint>${ic('clip',16)} Imprimer</button><button class="btn btn-ghost btn-icon" data-tclose aria-label="Fermer" title="Fermer">${ic('x',18)}</button></div></div>
    <div class="tour-b">${tourHTML()}</div></div>`;document.body.style.overflow='hidden';tourBar();el.querySelector('[data-tclose].btn').focus();}
function tourClose(){const el=document.getElementById('tourm');if(el)el.remove();document.body.style.overflow='';tourBar();}

/* ---- 4. aperçu IA concret, seulement si la prévision est forte ---- */
function predInline(id){const P=predOf(id)[0];if(!P)return'';
  if(S.offer<3){if(P.conf<3)return'';return `<button class="pinl is-lock pteaser" data-offers><span class="pt-t"><small>${ic('sparkle',14)} Prévu par l’IA</small><b>${esc(P.t)} : panne probable dans <span class="redact" aria-label="délai masqué">██</span> jours</b><span class="pt-u">Voir le délai avec l’offre IA</span></span><span class="pt-sp" aria-hidden="true">${spark(P)}</span></button>`;}
  return `<div class="pinl pfull"><span class="pt-t"><small>${ic('sparkle',14)} Prévu par l’IA · confiance ${CONF[P.conf].toLowerCase()}</small><b class="is-${urg(P)}">${esc(P.short)} ${esc(pWhen(P))}</b><span class="pt-u">${esc(P.obs)}</span>
    <span class="pt-a">${S.role==='commercial'?`<button class="btn btn-out" data-pmsg="${P.i}">${ic('msg',16)} Prévenir le client</button>`:`<button class="btn btn-out" data-pplan="${P.i}" ${S.pplanned&&S.pplanned[P.i]?'disabled':''}>${ic('clock',16)} ${S.pplanned&&S.pplanned[P.i]?'Au planning':'Planifier'}</button>`}<button class="btn btn-ghost" data-pgo="${P.i}">Voir la prévision</button></span></span><span class="pt-sp" aria-hidden="true">${spark(P)}</span></div>`;}

/* ---- placement : tous les bateaux au port à leur place (24 places par ponton, de chaque côté) ---- */
function berthXY(B){const i=PORTS.indexOf(B.port),[la,lo,dl,dg]=BERTHC[i<0?0:i],np=Math.max(1,PONTONS.length-1),row=Math.ceil(B.place/2)-1;return [la+(row/11-.5)*2*dl,lo+(B.pi/np-.5)*2*dg+(B.place%2?-1:1)*dg/(np*3)];}
function pmData(){return withData().filter(b=>!b.real).map(b=>{const g=gps(b.id),B=berth(b.id),st=anyState(b.id);
  const [lat,lon]=g.k==='sea'?[g.lat,g.lon]:berthXY(B);return {b,st,g,lat,lon,bad:pbTop(b.id),B,nogps:g.k==='off'};});}
{const bp9=buildParcMap;buildParcMap=function(el){bp9(el);if(!PM||!window.L)return;
  pontonGroups().forEach(g=>{const a=berthXY({port:g.port,pi:g.pi,place:1}),z=berthXY({port:g.port,pi:g.pi,place:24}),pad=0.00012;
    L.rectangle([[Math.min(a[0],z[0])-pad,Math.min(a[1],z[1])-pad*2],[Math.max(a[0],z[0])+pad,Math.max(a[1],z[1])+pad*2]],{color:'#c2410c',weight:2,dashArray:'6 6',fillOpacity:.06,interactive:false}).addTo(PM)
      .bindTooltip(`Ponton ${g.ponton} : ${g.k==='quai'?'coupure probable':'problème commun'}`,{permanent:true,direction:'top',className:'pgrp-tt'});});};}

/* ---- branchements ---- */
{const pp9=pmPanel;pmPanel=function(id){const h=pp9(id);if(!h)return h;const on=S.tour.has(id);
  return h.replace('<a class="btn btn-ghost" href="#bateaux" data-go-boat=',`<button class="btn btn-ghost" data-tsel="${id}" aria-pressed="${on}">${ic(on?'check':'plus',16)} ${on?'Dans la tournée':'Ajouter à la tournée'}</button><a class="btn btn-ghost" href="#bateaux" data-go-boat=`);};}
{const vc9=vCapteurs;vCapteurs=function(){const h=vc9();if(S.capBoat)return h;const i=h.indexOf('</p>',h.indexOf('role-intro'));return i<0?h:h.slice(0,i+4)+pontonBanner()+h.slice(i+4);};}
{const vd9=vDashboard;vDashboard=function(){const h=vd9();if(S.role!=='directeur')return h;const c=orphCard();if(!c)return h;const i=h.indexOf('<div class="wrap">');return i<0?h+c:h.slice(0,i+18)+c+h.slice(i+18);};}
{const r9=render;render=function(){suWatch();document.body.dataset.capview=route()==='capteurs'&&!S.capBoat?(S.cview||'cartes'):'';r9.apply(this,arguments);tourBar();};}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;let a;
  if(a=t.closest('[data-tsel]')){e.stopPropagation();const id=a.dataset.tsel;if(a.type!=='checkbox')e.preventDefault();const on=a.type==='checkbox'?a.checked:!S.tour.has(id);on?S.tour.add(id):S.tour.delete(id);
    if(a.type!=='checkbox'&&typeof ppRe==='function')ppRe();tourBar();return;}
  if(t.closest('.tsel-l')){e.stopPropagation();return;}
  if(t.closest('[data-tgo]')){tourOpen();return;}
  if(t.closest('[data-tclear]')){S.tour.clear();render();return;}
  if(t.closest('[data-tclose]')){tourClose();return;}
  if(a=t.closest('[data-ttel]')){S.tourTel=a.dataset.ttel==='1';tourOpen();return;}
  if(t.closest('[data-tprint]')){window.print();return;}
  if(a=t.closest('[data-sumv]')){e.preventDefault();e.stopPropagation();const [id,c]=a.dataset.sumv.split('|');suMove(id,c);return;}
  if(a=t.closest('[data-susim]')){e.stopPropagation();const id=a.dataset.susim,k=suKey(id);if(NORM[k]&&V[id]){NORM[k](V[id]);delete SS5[id+'|'+k];}render();return;}
  if(a=t.closest('[data-arrsim]')){const id=a.dataset.arrsim,B=berth(id),L=laterOf(id);S.back[id]=hm(new Date());
    notify({i:'anchor',t:`${boat(id).name} est rentré, place ${B.ponton} ${B.place}`,b:`${L.length?L.map(d=>`${d.n} : ${d.main(V[id])}`).join(' · '):'Point à voir'}, à vérifier.`,take:id});render();return;}
  if(a=t.closest('.ntf [data-sutake]')){setTimeout(()=>{const n=a.closest('.ntf');if(n)n.remove();if(route()==='capteurs')render();},0);return;}
  if(t.closest('[data-ntfx]')){const n=t.closest('.ntf');if(n)n.remove();return;}
  if(a=t.closest('[data-capi]')){toast(`Appel simulé : capitainerie de ${a.dataset.capi.split(' · ')[0]}, 02 51 99 00 18`);return;}
  if(a=t.closest('[data-sugo]')){S.cview='suivi';try{localStorage.setItem('sp-cview','suivi')}catch(_){}if(route()==='capteurs')render();else location.hash='#capteurs';return;}
},true);
document.addEventListener('change',e=>{const t=e.target;
  if(t.matches&&t.matches('[data-sumove]')){const id=t.dataset.sumove;suMove(id,t.value);setTimeout(()=>{const s=document.querySelector(`[data-sumove="${id}"]`);if(s)s.focus();},0);}
  if(t.id==='srtsel'){S.usort=t.value==='u';try{localStorage.setItem('sp-usort',t.value)}catch(_){}render();}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.getElementById('tourm'))tourClose();});
document.addEventListener('dragstart',e=>{const c=e.target.closest&&e.target.closest('[data-sucard]');if(!c)return;e.dataTransfer.setData('text/plain',c.dataset.sucard);e.dataTransfer.effectAllowed='move';c.classList.add('is-drag');});
document.addEventListener('dragend',e=>{document.querySelectorAll('.is-drag,.is-over').forEach(x=>x.classList.remove('is-drag','is-over'));});
document.addEventListener('dragover',e=>{const c=e.target.closest&&e.target.closest('[data-sucol]');if(!c)return;e.preventDefault();document.querySelectorAll('.sucol.is-over').forEach(x=>x!==c&&x.classList.remove('is-over'));c.classList.add('is-over');});
document.addEventListener('drop',e=>{const c=e.target.closest&&e.target.closest('[data-sucol]');if(!c)return;e.preventDefault();const id=e.dataTransfer.getData('text/plain');c.classList.remove('is-over');if(id)suMove(id,c.dataset.sucol);});

/* ======================= v43 · cartes calmes : 4 éléments au plus, la couleur seulement pour l'état ======================= */
/* le problème principal en une ligne (+ depuis quand et le compte à rebours, en gris) */
function anyProb(id){const v=V[id];
  if(v){const bad=devicesOf(id).filter(d=>d.s[0]!=='ok').sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]]);if(!bad.length)return null;const t=bad[0];
    return {t,bad,txt:`${t.n} : ${t.main(v)}`,sub:[(v.since||{})[t.k],ttlTxt(id,t.k)].filter(Boolean).join(' · ')};}
  if(typeof REALS==='undefined'||!REALS[id])return null;const rows=realRows(id);rows.forEach(r=>rRow(r,false));
  const t=rows.filter(r=>r.st==='crit'||r.st==='warn').sort((p,q)=>RANK[p.st]-RANK[q.st])[0];return t?{t:null,bad:[],txt:`${t.n} : ${t.val}`,sub:t.why}:null;}
/* une ligne d'info : qui s'en occupe, sinon personne, sinon la place */
function cInfo(id){const s=S.suivi[id];
  if(s)return `${ic('user',16)}<span><b>${esc(s.who)}</b> s’en occupe · ${esc(SU[s.st].toLowerCase())}${s.st==='prevu'&&s.date?' '+suDate(s.date):''}</span>`;
  if(V[id]&&anyState(id)!=='ok')return `${ic('user',16)}<span>${orphH(id)>24?esc(orphTxt(id)):'Personne ne s’en occupe'}</span>`;
  return `${ic(V[id]&&atSea(id)?'compass':'pin',16)}<span>${esc(whereTxt(id))}</span>`;}
/* une seule action */
const cAct=id=>V[id]&&anyState(id)!=='ok'&&!S.suivi[id]?`<button class="btn btn-out" data-sutake="${id}">Je m’en occupe</button>`:`<a class="btn btn-ghost" href="#capteurs" data-capboat="${id}">Voir les capteurs</a>`;
/* l'IA en une ligne grise */
function iaLine(id){const P=typeof predOf==='function'?predOf(id)[0]:null;if(!P)return'';
  if(S.offer<3)return P.conf<3?'':`<button class="cm-i" data-offers>${ic('sparkle',16)}<span>IA : ${esc(P.t.toLowerCase())}, panne probable dans <span class="redact" aria-label="délai masqué">██</span> jours · Découvrir l’offre</span></button>`;
  return `<button class="cm-i" data-pgo="${P.i}">${ic('sparkle',16)}<span>IA : ${esc(P.short.toLowerCase())} ${esc(pWhen(P))} · Voir</span></button>`;}
/* le menu « ⋯ » : tout ce qui n'est plus sur la carte, à un clic */
function cMore(id){const v=V[id],p=anyProb(id),it=[],ia=iaLine(id);if(ia)it.push(ia);
  if(p&&p.t)it.push(`<button class="cm-i" data-gosen="${id}|${p.t.k}">${ic('pulse',16)}<span>Voir la courbe : ${esc(p.t.n)}</span></button>`);
  if(p&&p.bad.length>1){const n=p.bad.length-1;it.push(`<span class="cm-l">+ ${n} autre${n>1?'s':''} point${n>1?'s':''}</span>`);p.bad.slice(1).forEach(d=>it.push(`<button class="cm-i" data-gosen="${id}|${d.k}">${sDot(d.k,v,d.s[0],24)}<span>${esc(d.n)} : ${esc(d.main(v))}</span></button>`));}
  if(p)it.push(`<span class="cm-i is-txt">${ic(v&&atSea(id)?'compass':'pin',16)}<span>${esc(whereTxt(id))}</span></span>`);
  if(V[id]&&gps(id).k==='off')it.push(`<span class="cm-i is-txt">${ic('pinoff',16)}<span>GPS non partagé par le propriétaire</span></span>`);
  if(S.suivi[id])it.push(`<button class="cm-i" data-su="${id}">${ic('edit',16)}<span>Changer le suivi</span></button>`);
  if(S.role==='commercial'&&v){const m=(COLS[S.role]||[]).filter(c=>v[c]===undefined&&PROD[c]&&!S.sent[sentKey(id,c)]);if(m[0])it.push(`<button class="cm-i" data-propose="${id}|${m[0]}">${ic('plus',16)}<span>Proposer un capteur</span></button>`);}
  it.push(`<a class="cm-i" href="#bateaux" data-go-boat="${id}">${ic('boat',16)}<span>Voir la fiche</span></a>`);
  return `<details class="cmore"><summary class="btn btn-ghost btn-icon" aria-label="Plus d’infos et d’actions : ${esc(boat(id).name)}" title="Plus">⋯</summary><div class="cmore-m">${it.join('')}</div></details>`;}
/* la carte d'un bateau : nom + état, problème, une info, une action */
function card2(id,name){const w=anyState(id),p=anyProb(id);
  return `<article class="bc2" data-capboat="${id}"><div class="bc2-h"><a class="bc2-n" href="#capteurs" data-capboat="${id}">${esc(name)}</a>${stChip(w)}${cMore(id)}</div>
    ${p?`<div class="bc2-p"><b>${esc(p.txt)}</b>${p.sub?`<span>${esc(p.sub)}</span>`:''}</div>`:''}
    <div class="bc2-i">${cInfo(id)}</div><div class="bc2-a">${cAct(id)}</div></article>`;}
/* bateau OK : une ligne compacte */
const okLine=(id,name,tag='li')=>`<${tag} class="okr" data-capboat="${id}"><a class="bc2-n" href="#capteurs" data-capboat="${id}">${esc(name)}</a>${stChip('ok')}<span class="muted">${ic('clock',14)} ${esc(V[id]?V[id].lastSeen:'export')}</span></${tag}>`;
function gridV2(rows,RL){const pb=rows.filter(r=>r.w!=='ok'),ok=rows.filter(r=>r.w==='ok'),rp=RL.filter(x=>x.w!=='ok'&&(S.cf==='all'||x.w===S.cf)),ro=RL.filter(x=>x.w==='ok'&&(S.cf==='all'||S.cf==='ok')),n=ok.length+ro.length;
  return `${pb.length+rp.length?`<div class="scgrid bgrid bg2">${pb.map(r=>card2(r.b.id,r.b.name)).join('')}${rp.map(x=>card2(x.R.id,x.R.name)).join('')}</div>`:''}
    ${n?`<details class="okgrp" ${S.cf==='ok'?'open':''}><summary>${ic('check',16)} ${n} bateau${n>1?'x':''} OK</summary><ul class="okl">${ok.map(r=>okLine(r.b.id,r.b.name)).join('')}${ro.map(x=>okLine(x.R.id,x.R.name)).join('')}</ul></details>`:''}`;}
function lrow2(id,name,sub,w){const p=anyProb(id),v=V[id];
  return `<tr class="lrow" data-capboat="${id}"><td class="tsel">${v?`<label class="tsel-l"><input type="checkbox" data-tsel="${id}" ${S.tour.has(id)?'checked':''} aria-label="Ajouter ${esc(name)} à la tournée"></label>`:''}</td>
    <td class="lb2"><a class="bc2-n" href="#capteurs" data-capboat="${id}">${esc(name)}</a><small>${esc(sub)}</small></td>
    <td>${p?`<div class="bc2-p"><b>${esc(p.txt)}</b>${p.sub?`<span>${esc(p.sub)}</span>`:''}</div>`:'<span class="muted">Rien à signaler</span>'}${w!=='ok'?`<div class="bc2-i">${cInfo(id)}</div>`:''}</td>
    <td class="muted">${esc(v?v.lastSeen:'—')}</td><td>${stChip(w)}</td><td><div class="lact">${w!=='ok'?cAct(id):''}${cMore(id)}</div></td></tr>`;}
const kcard2=(id,name,w)=>w==='ok'?okLine(id,name,'article').replace('class="okr"','class="bc2 kok"'):card2(id,name);
/* les menus « ⋯ » : un seul ouvert, fermé au clic ailleurs ; « Je m'en occupe » redessine la page */
document.addEventListener('toggle',e=>{const d=e.target;if(d.matches&&d.matches('.cmore')&&d.open)document.querySelectorAll('.cmore[open]').forEach(x=>{if(x!==d)x.open=false;});},true);
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
  if(!t.closest('.cmore'))document.querySelectorAll('.cmore[open]').forEach(x=>x.open=false);
  if(t.closest('[data-sutake]')&&route()==='capteurs'&&!t.closest('.ntf'))setTimeout(render,0);},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const o=document.querySelector('.cmore[open]');if(o){o.open=false;o.querySelector('summary').focus();}}});

/* ======================= Courbes au clic, comme la v41 : même explorateur partout (détail, bateau réel, panneau de la carte) ======================= */
const CHINT_TXT='Touchez un capteur pour voir sa courbe, plusieurs pour les croiser.';
/* panneau de la carte, onglet Capteurs : un clic sélectionne le capteur (même règle que le détail) et ouvre l'explorateur sous la ligne */
function ppSel(id,k){const t=sensorTarget(k);return !!(t.fam&&S.ex.grp===t.fam&&(S.ex.show||[]).includes(t.x));}
function ppEx(id,k){if(k!==S.pp.open)return'';const t=sensorTarget(k);
  if(S.ex.grp&&(S.ex.show||[]).length&&XS[t.x])return `<div id="explorer" class="cexp" data-boat="${id}">${explorerHTML(id)}</div>`;
  return XS[t.x]?'':lc5(id,k);}
function ppSen(id,k){const t=sensorTarget(k),sh=S.ex.show||[];
  if(!t.fam||S.ex.grp!==t.fam||!sh.length){S.ex.grp=t.fam||null;S.ex.show=[t.x];S.ex.mode='cartes';S.ex.z=null;S.pp.open=k;}
  else if(sh.includes(t.x)){S.ex.show=sh.filter(x=>x!==t.x);
    if(!S.ex.show.length){S.ex.grp=null;S.pp.open=null;}
    else if(S.pp.open===k){const d=devicesOf(id).find(d=>sensorTarget(d.k).x===S.ex.show[0]);S.pp.open=d?d.k:null;}}
  else{S.ex.show=[...sh,t.x];if(!S.pp.open)S.pp.open=k;}
  ppRe();}
{const p45=ppRe;ppRe=function(){p45();const ex=document.querySelector('#pmpanel #explorer');if(ex)renderExplorer();};}
/* le texte d'aide une seule fois, en haut de la page d'un bateau */
{const r45=render;render=function(){r45.apply(this,arguments);if(route()==='capteurs'&&S.capBoat){const w=document.querySelector('.cwrap');if(w&&!w.querySelector('.chint1'))w.insertAdjacentHTML('afterbegin',`<p class="chint1">${ic('pulse',16)} ${CHINT_TXT}</p>`);}};}

/* ======================= v46 · Fonctions à l'essai : parler au bateau, carnet de santé certifié, maintenance qui s'organise seule ======================= */
const LABS=[['chat','Parler au bateau','On écrit ou on dit « Princess 2, ça va ? » : le bateau répond à partir de ses capteurs.'],
  ['carnet','Carnet de santé','L’historique des capteurs, certifié, pour vendre un bateau d’occasion.'],
  ['auto','Maintenance automatique','L’IA prévoit la panne, réserve la pièce et propose un créneau au client.']];
const lsGet=(k,d)=>{try{const x=localStorage.getItem(k);return x==null?d:JSON.parse(x)}catch(_){return d}},lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
S.labs=Object.assign({chat:false,carnet:false,auto:false},lsGet('sp-labs2',{}));S.labsOpen=false;
S.chatMode=lsGet('sp-chatmode','ecrire');S.carMode='vendeur';S.autoMode=lsGet('sp-automode2','valider');
S.chats={};S.chatId=null;S.AUTO={};
const LAB=k=>!!S.labs[k];

/* ---------- bouton « Essais » dans la barre du haut : un interrupteur par fonction ---------- */
function labsMenu(){return `<div class="labm" role="dialog" aria-label="Fonctions à l’essai"><b class="labm-t">Fonctions à l’essai</b>${LABS.map(([k,l,d])=>`<div class="labr"><span><b>${l}</b><span>${d}</span></span><span class="toggle" role="switch" tabindex="0" data-labt="${k}" aria-checked="${LAB(k)}" aria-label="${l}"></span></div>`).join('')}<p class="labm-n">Données d’exemple : aucune vraie IA ni vrai service n’est appelé.</p></div>`;}
function labsBtn(){const tb=document.getElementById('topbar');if(!tb)return;const old=tb.querySelector('.labw');if(old)old.remove();const ref=tb.querySelector('[data-fblist]');if(!ref)return;
  ref.insertAdjacentHTML('beforebegin',`<div class="labw"><button class="btn btn-ghost btn-sm" data-labs aria-expanded="${S.labsOpen}">${ic('sparkle',16)} Essais <span class="scount">${LABS.filter(([k])=>LAB(k)).length}</span></button>${S.labsOpen?labsMenu():''}</div>`);}
{const rt46=renderTop;renderTop=function(){rt46.apply(this,arguments);labsBtn();};}

/* ---------- 1. Parler au bateau ---------- */
const CH_SUG=['Ça va ?','Ta batterie ?','Où es-tu ?','Quoi de neuf depuis hier ?','Une panne à prévoir ?'];
function boatSay(id,q){const b=boat(id),v=V[id];if(!v)return 'Je n’envoie pas encore de données : je ne peux pas encore vous répondre.';
  const n=norm(q),has=(...w)=>w.some(x=>n.includes(x)),D=devicesOf(id),bad=D.filter(d=>d.s[0]!=='ok').sort((p,c)=>RANK[p.s[0]]-RANK[c.s[0]]),B=berth(id),g=gps(id),since=k=>(v.since||{})[k];
  const K={
    battS:()=>{let s=`Ma batterie de service est à ${nf(v.battS,1)} V`;
      if(v.quai===false&&v.battS<12.4)s+=` et baisse ${since('quai')||'depuis hier'} parce que ma prise de quai est débranchée.`;else s+=v.battS<12.2?' : c’est bas.':v.soh<70?`, mais elle est usée (santé ${v.soh} %).`:' : elle est bien chargée.';
      const h=ttlH(id,'battS');if(isFinite(h))s+=` Il me reste ${Math.round(h)} h environ avant d’être à plat.`;return s;},
    battM:()=>`Ma batterie moteur est à ${nf(v.battM,1)} V${v.battM<12.2?' : je risque de ne pas démarrer.':'.'}`,
    quai:()=>v.quai===false?`Ma prise de quai est débranchée ${since('quai')||'depuis hier'} : sans courant, mes batteries se vident.`:'Ma prise de quai est branchée : je reçois le courant du port.',
    cale:()=>v.cale?'Il y a de l’eau dans ma cale : il faut venir vérifier vite.':'Ma cale est sèche : pas d’eau détectée.',
    eh:()=>v.eh==null?'Je n’ai pas de compteur d’heures moteur.':`Mon moteur a ${nf(v.eh)} h. Ma prochaine révision est à ${nf(v.next)} h, dans ${v.next-v.eh} h${ttlTxt(id,'eh')?`, soit ${ttlTxt(id,'eh').replace('révision ','')}`:''}.`,
    hum:()=>v.hum==null?'Je n’ai pas de capteur d’humidité.':`L’humidité de ma cabine est à ${nf(v.hum)} %${v.hum>75?' : c’est trop, la moisissure peut arriver.':' : l’air est sain.'}`,
    gsm:()=>`Mon boîtier capte ${v.gsm} barre${v.gsm>1?"s":""} sur 5${v.gsm<=1?' : mes données arrivent en retard':''}. Dernier envoi : ${v.lastSeen}.`,
    carb:()=>v.carb==null?'Je n’ai pas de jauge de carburant.':`Mon réservoir de carburant est à ${v.carb} %.`,
    noires:()=>v.noires==null?'Je n’ai pas de capteur d’eaux noires.':`Mon réservoir d’eaux noires est à ${v.noires} %${v.noires>80?' : il faut le vider.':'.'}`,
    eau:()=>v.eau==null?'Je n’ai pas de jauge d’eau douce.':`Mon réservoir d’eau douce est à ${v.eau} %.`,
    porte:()=>v.porte?'Ma porte de cabine est ouverte alors que personne n’est prévu à bord.':'Ma porte de cabine est fermée.',
    mvt:()=>v.mvt?'Il y a du mouvement à bord.':'Personne à bord.',
    fumee:()=>v.fumee?'Je détecte de la fumée : il faut prévenir le port tout de suite !':'Pas de fumée à bord.'};
  if(has('batter','charge','volt','autonom'))return K.battS();
  if(has('quai','prise','branch','courant'))return K.quai();
  if(has('cale','fuite','voie d','coule'))return K.cale();
  if(has('ou es','ou est','position','place','ponton','port','en mer'))return atSea(id)?`Je suis en mer, ${g.where.toLowerCase()}. Au retour, je reprends ma place : ${B.short}, ${B.port.split(' · ')[0]}.`:`Je suis au port : ${B.short}, ${B.port.split(' · ')[0]}.${g.k==='off'?' Mon propriétaire ne partage pas ma position GPS.':''}`;
  if(has('moteur','revision','heure','vidange'))return K.eh();
  if(has('humid','moisi'))return K.hum();
  if(has('reseau','boitier','donnee','gsm','signal'))return K.gsm();
  if(has('carbur','gasoil','essence','plein'))return K.carb();
  if(has('toilet','eaux noires'))return K.noires();
  if(has('eau douce'))return K.eau();
  if(has('porte','intrus','vol','mouvement','alarme','securite','fumee'))return [K.porte(),K.mvt(),K.fumee()].join(' ');
  if(has('hier','journal','quoi de neuf','histor','dernier','arrive'))return 'Voici mes derniers événements : '+journal(b).slice(0,3).map(e=>`${e[0]}, ${e[1].charAt(0).toLowerCase()+e[1].slice(1)}`).join(' ; ')+'.';
  if(has('panne','prevision','prevoir','futur','bientot')){const P=predOf(id)[0];if(!P)return 'Aucune panne prévue d’après mes courbes.';if(S.offer<3)return 'J’ai une prévision, mais elle est réservée à l’offre IA.';return `${P.est}, confiance ${CONF[P.conf].toLowerCase()}. ${P.obs}`;}
  if(has('qui','occupe','suivi','technicien'))return S.suivi[id]?`${S.suivi[id].who} s’occupe de moi : ${SU[S.suivi[id].st].toLowerCase()}.`:'Personne ne s’occupe de moi pour l’instant.';
  if(has('ca va','etat','comment','bonjour','salut','tout va','quoi')){
    if(!bad.length)return `Oui, tout va bien : mes ${D.length} capteurs sont normaux. Dernier envoi ${v.lastSeen}.`;
    /* la batterie explique déjà la prise de quai : on ne la répète pas */
    const ks=bad.map(d=>d.k).filter(k=>K[k]&&!(k==='quai'&&bad.some(d=>d.k==='battS')&&v.battS<12.4));
    const more=bad.length-ks.slice(0,2).length-(ks.length<bad.length?bad.length-ks.length:0);
    return (bad[0].s[0]==='crit'?'Non, pas vraiment. ':'Pas tout à fait. ')+ks.slice(0,2).map(k=>K[k]()).join(' ')+(more>0?` Et ${more} autre${more>1?'s':''} point${more>1?'s':''} à regarder.`:'');}
  return 'Je n’ai pas compris. Demandez-moi par exemple : ça va, ta batterie, où es-tu, ton moteur ou quoi de neuf depuis hier.';}

function chatBoatIn(q){const n=norm(q);return withData().filter(b=>!b.real).map(b=>b.name).sort((a,c)=>c.length-a.length).map(nm=>S.boats.find(b=>b.name===nm)).find(b=>n.includes(norm(b.name)));}
function chatOpen(id){S.chatId=id||S.chatId||pmData()[0].b.id;const c=S.chats[S.chatId]=S.chats[S.chatId]||[];if(!c.length)c.push({w:'boat',t:`Bonjour, je suis ${boat(S.chatId).name}. Posez-moi une question : je réponds à partir de mes capteurs.`});chatRender(true);}
function chatClose(){const el=document.getElementById('bchat');if(el)el.remove();}
function chatRender(focus){let el=document.getElementById('bchat');if(!el){el=document.createElement('aside');el.id='bchat';el.setAttribute('role','dialog');el.setAttribute('aria-label','Parler au bateau');document.body.appendChild(el);}
  const id=S.chatId,c=S.chats[id]||[],voice=S.chatMode==='parler';
  el.innerHTML=`<div class="bch-h"><span class="bch-av">${ic('boat',18)}</span><label class="bch-sel"><span class="sr">Bateau</span><select data-chatboat>${withData().filter(b=>!b.real).sort((a,c)=>a.name.localeCompare(c.name,'fr')).map(b=>`<option value="${b.id}" ${b.id===id?'selected':''}>${esc(b.name)}</option>`).join('')}</select></label>${stChip(anyState(id))}<button class="btn btn-ghost btn-icon" data-chatx aria-label="Fermer" title="Fermer">${ic('x',18)}</button></div>
    <div class="seg bch-mode" role="group" aria-label="Mode"><button data-chatmode="ecrire" aria-pressed="${!voice}">${ic('msg',16)} Écrire</button><button data-chatmode="parler" aria-pressed="${voice}">${ic('pulse',16)} Parler</button></div>
    <ol class="bch-l" aria-live="polite">${c.map(m=>`<li class="bch-m is-${m.w}">${m.w==='boat'?`<span class="bch-who">${esc(boat(m.id||id).name)}</span>`:''}<span>${esc(m.t)}</span>${m.w==='boat'&&m.src?'<small>D’après les capteurs</small>':''}</li>`).join('')}${S.chatTyping?`<li class="bch-m is-boat is-typing"><span>…</span></li>`:''}</ol>
    <div class="bch-sug">${CH_SUG.map(s=>`<button class="fchip" data-chatq="${esc(s)}">${esc(s)}</button>`).join('')}</div>
    ${voice?`<div class="bch-voice"><button class="bch-mic ${S.chatListen?'is-on':''}" data-chatmic aria-pressed="${!!S.chatListen}">${ic('pulse',24)}<span>${S.chatListen?'J’écoute…':'Appuyer pour parler'}</span></button><p>Voix simulée dans le prototype : aucun micro n’est utilisé.</p></div>`
      :`<form class="bch-in" data-chatform><label class="sr" for="chatq">Votre question</label><input id="chatq" autocomplete="off" placeholder="« ${esc(boat(id).name)}, ça va ? »"><button class="btn btn-pri" type="submit">Envoyer</button></form>`}`;
  const L=el.querySelector('.bch-l');L.scrollTop=L.scrollHeight;if(focus){const i=el.querySelector('#chatq')||el.querySelector('[data-chatmic]');if(i)i.focus();}}
function chatAsk(q){q=q.trim();if(!q)return;let id=S.chatId;const other=chatBoatIn(q);if(other&&other.id!==id){id=S.chatId=other.id;S.chats[id]=S.chats[id]||[];}
  S.chats[id].push({w:'me',t:q});S.chatTyping=true;chatRender();setTimeout(()=>{S.chatTyping=false;S.chats[id].push({w:'boat',t:boatSay(id,q),src:1,id});chatRender();},RMm()?0:650);}

/* ---------- 2. Carnet de santé certifié ---------- */
function carnetData(id){const v=V[id],s=seedOf(id+'|carnet'),B=berth(id),days=Math.round((HNOW-HSTART)/24);
  const deep=id==='b2'?1:(v.battS<11.8?1:s%7===0?1:0),caleEv=v.cale?1:0,rev=v.eh>=100?Math.floor(v.eh/100):0,revOk=Math.max(0,rev-(s%9===0?1:0));
  const on=Math.max(88,100-s%9-(online(id)?0:6));
  return {days,deep,caleEv,rev,revOk,on,soh:v.soh,code:'SNP-'+(seedOf(id+'certif')*7919%1e6).toString(36).toUpperCase().padStart(4,'0')+'-'+String(days).padStart(3,'0'),
    eh:v.eh,ehM:v.eh!=null?Math.max(1,Math.round(v.eh/Math.max(6,12+s%24))):null,hum:v.hum,humD:v.hum>75?Math.round(4+s%10):s%3};}
function carnetHTML(id){const b=boat(id),v=V[id],d=carnetData(id),sell=S.carMode==='vendeur',D=devicesOf(id),cnt=D.length;
  const sec=(t,ok,line,proof,arg)=>`<section class="cn-s"><div class="cn-sh">${ic(ok?'check':'alert',18)}<b>${t}</b></div><p class="cn-v">${line}</p>${proof?`<p class="cn-p">${proof}</p>`:''}${sell&&arg?`<p class="cn-arg">${ic('award',16)}<span><b>Argument :</b> ${arg}</span></p>`:''}</section>`;
  const S1=v.battS!=null?sec('Batteries',d.deep===0&&(d.soh||100)>=80,d.deep===0?'Batteries entretenues : jamais vidées sous 11,8 V.':`${d.deep} décharge profonde relevée (prise de quai débranchée).`,`Santé de la batterie de service : ${d.soh||'—'} %${v.battM!=null?` · batterie moteur ${nf(v.battM,1)} V`:''}.`,'des batteries suivies jour et nuit, l’acheteur n’aura pas de mauvaise surprise.'):'';
  const S2=v.cale!==undefined?sec('Cale',d.caleEv===0,d.caleEv===0?'Jamais d’eau dans la cale.':'De l’eau a été détectée dans la cale.',`Capteur de cale relevé en continu depuis ${d.days} jours.`,'« jamais d’eau dans la cale » est la question n° 1 des acheteurs.'):'';
  const S3=v.eh!=null?sec('Moteur',d.revOk===d.rev,`Heures moteur réelles : ${nf(d.eh)} h, relevées par le boîtier.`,`Révisions faites à l’heure : ${d.revOk} sur ${d.rev} · environ ${d.ehM} h par mois.`,'des heures réelles, pas déclarées : le prix se discute moins.'):'';
  const S4=v.hum!=null?sec('Cabine',d.humD<5,d.humD<5?'Cabine saine : humidité maîtrisée.':`Humidité au-dessus de 75 % pendant ${d.humD} jours.`,`Humidité actuelle : ${nf(v.hum)} %.`,'pas de moisissure cachée dans les boiseries.'):'';
  const reg=Object.entries(S.suivi).filter(([i,s])=>i===id&&s.st==='regle'),pl=PLAN.filter(p=>p.b===id);
  const S5=sec('Entretien suivi',true,`${pl.length+reg.length} intervention${pl.length+reg.length>1?'s':''} enregistrée${pl.length+reg.length>1?'s':''} par la concession.`,[...pl.map(p=>`${p.d} : ${esc(p.t)}`),...reg.map(([,s])=>esc(s.proof||'Réglé'))].slice(0,4).join(' · ')||'Aucune pour l’instant.','un entretien fait chez le concessionnaire, avec les preuves.');
  const todo=D.filter(x=>x.s[0]!=='ok');
  return `<header class="cn-hd"><div><h3 id="cnt">Carnet de santé · ${esc(b.name)}</h3><p class="muted">${esc(b.model||'')} · N° de coque ${esc(b.hin||'—')}${sell?` · ${esc(capW(b.owner||''))}`:''}</p><p class="muted">Données du 1 août au ${dOf(HNOW).getUTCDate()} novembre 2026 · ${d.days} jours · boîtier en ligne ${d.on} % du temps · ${cnt} capteurs</p></div>
      <div class="cn-seal">${ic('shield',28)}<span><b>Certifié Seanapps</b><small>Code ${d.code}</small><small>Relevé par le boîtier, non modifiable</small></span></div></header>
    ${cnt<6?`<p class="cn-part">${ic('info',16)} Carnet partiel : ${cnt} capteurs seulement. ${sell?'Équiper le bateau du kit complet rend le carnet plus convaincant.':''}${sell&&S.role==='commercial'?` <button class="btn btn-out" data-propose="${id}|opp|${encodeURIComponent('Kit capteurs complet pour le carnet de santé')}">Proposer l’équipement</button>`:''}</p>`:''}
    <div class="cn-g">${S1}${S2}${S3}${S4}${S5}</div>
    ${sell&&todo.length?`<section class="cn-todo"><b>${ic('clip',16)} À régler avant la vente</b><ul>${todo.map(x=>`<li>${esc(x.n)} : ${esc(x.main(v))}</li>`).join('')}</ul></section>`:''}
    <p class="cn-foot">Pour vérifier ce carnet : seanapps.example/carnet · code ${d.code} (lien d’exemple).</p>`;}
function carnetOpen(id){S.carId=id;let el=document.getElementById('carnetm');if(!el){el=document.createElement('div');el.id='carnetm';document.body.appendChild(el);}
  el.innerHTML=`<div class="pm-scrim" data-carx></div><div class="cn-m" role="dialog" aria-modal="true" aria-labelledby="cnt"><div class="cn-bar"><div class="seg" role="group" aria-label="Version du carnet"><button data-carmode="vendeur" aria-pressed="${S.carMode==='vendeur'}">Vue vendeur</button><button data-carmode="acheteur" aria-pressed="${S.carMode==='acheteur'}">Vue acheteur</button></div>
    <span class="cn-sp"></span><button class="btn btn-ghost" data-carprint>${ic('clip',16)} Imprimer</button><button class="btn btn-pri" data-carsend>${ic('send',16)} Envoyer à l’acheteur</button><button class="btn btn-ghost btn-icon" data-carx aria-label="Fermer" title="Fermer">${ic('x',18)}</button></div>
    <div class="cn-b">${carnetHTML(id)}</div></div>`;document.body.style.overflow='hidden';el.querySelector('[data-carx].btn').focus();}
function carnetClose(){const el=document.getElementById('carnetm');if(el)el.remove();document.body.style.overflow='';}

/* ---------- 3. Maintenance qui s'organise toute seule ---------- */
const PARTS={'Batterie de service':['Batterie AGM 12 V 100 Ah','BAT-AGM-100'],'Pompe de cale':['Pompe de cale 2000 GPH + joints','PMP-2000'],'Température moteur':['Roue à aubes + filtre à eau de mer','RAU-38'],'Santé de la batterie':['Batterie AGM 12 V 100 Ah','BAT-AGM-100'],'Humidité cabine':['Déshumidificateur 12 V','DSH-12']};
function autoSlot(i){const d=new Date(Date.now()+(2+i%3)*864e5);if(d.getDay()===0)d.setDate(d.getDate()+1);if(d.getDay()===6)d.setDate(d.getDate()+2);const h=[9,14,10,15][i%4];return {lab:`${DJ5[d.getDay()]} ${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')} · ${h} h – ${h+2} h`,short:`${cap1(DJ5[d.getDay()].replace('.',''))}. ${d.getDate()}`};}
function autoGet(i){const P=PRED[i];return S.AUTO[i]=S.AUTO[i]||{st:S.autoMode==='auto'?4:2,slot:autoSlot(i),part:PARTS[P.t]||['Pièce selon diagnostic','DIAG']};}
function autoHTML(i){const P=PRED[i],b=boat(P.id),A=autoGet(i),auto=S.autoMode==='auto',fn=capW(b.owner||'').split(' ')[0];
  const step=(n,t,done,body,act)=>`<li class="au-s ${done?'is-done':A.st===n?'is-now':''}"><span class="au-n">${done?ic('check',16):n}</span><div><b>${t}</b>${body?`<p>${body}</p>`:''}${!done&&A.st===n&&act?`<div class="au-a">${act}</div>`:''}</div></li>`;
  return `<header class="au-hd"><h3 id="aut">Maintenance organisée par l’IA · ${esc(b.name)}</h3><div class="seg" role="group" aria-label="Mode"><button data-automode="auto" aria-pressed="${auto}">Automatique</button><button data-automode="valider" aria-pressed="${!auto}">Je valide avant envoi</button></div></header>
    <p class="muted au-mode">${auto?'L’IA réserve la pièce et propose le créneau toute seule. Vous êtes prévenu à chaque étape.':'L’IA prépare tout, vous validez avant que la pièce soit réservée et que le client reçoive la proposition.'}</p>
    <div class="au-g"><ol class="au-l">
      ${step(1,'Panne prévue',true,`${esc(P.est)} · confiance ${CONF[P.conf].toLowerCase()}.`)}
      ${step(2,'Pièce réservée',A.st>2,`${esc(A.part[0])} · réf. ${A.part[1]} · magasin de la concession, 2 en stock.`,`<button class="btn btn-out" data-autonext="${i}">Réserver la pièce</button>`)}
      ${step(3,'Créneau proposé au client',A.st>3,`${esc(A.slot.lab)} · envoyé dans l’app de ${esc(capW(b.owner||'client'))}.`,`<button class="btn btn-out" data-autonext="${i}">Envoyer au client</button>`)}
      ${step(4,'Au planning du technicien',A.st>4,A.st>4?`Ajouté au planning de ${esc(PEOPLE.technicien.n)} : ${esc(A.slot.lab)}.`:'Dès que le client accepte.',null)}
    </ol>
    <div class="au-ph" aria-label="Aperçu de l’app du client"><div class="au-scr"><small>App Seanapps · ${esc(fn||'client')}</small>
      ${A.st>=4?`<div class="au-card"><b>${esc(b.name)} · entretien conseillé</b><span>${esc(P.t)} : ${esc(P.est.toLowerCase())}.</span><span><b>Créneau proposé :</b> ${esc(A.slot.lab)}</span>
        ${A.st===4?`<div class="au-ca"><button class="btn btn-pri" data-autook="${i}">Accepter</button><button class="btn btn-ghost" data-autoother="${i}">Autre créneau</button></div><small>Démo : touchez « Accepter » à la place du client.</small>`:`<p class="au-ok">${ic('check',16)} Rendez-vous confirmé</p>`}</div>`
        :'<p class="muted">Rien d’envoyé pour l’instant.</p>'}</div></div></div>`;}
function autoOpen(i){S.autoI=i;let el=document.getElementById('autom');if(!el){el=document.createElement('div');el.id='autom';document.body.appendChild(el);}autoGet(i);
  el.innerHTML=`<div class="pm-scrim" data-autox></div><div class="au-m" role="dialog" aria-modal="true" aria-labelledby="aut"><button class="btn btn-ghost btn-icon au-x" data-autox aria-label="Fermer" title="Fermer">${ic('x',18)}</button>${S.offer<3?`<div class="au-lock"><h3 id="aut">Maintenance automatique</h3><p>L’IA prévoit la panne, réserve la pièce et propose un créneau au client. Disponible avec l’offre IA.</p><button class="btn btn-pri" data-offers>Découvrir l’offre</button></div>`:autoHTML(i)}</div>`;
  document.body.style.overflow='hidden';const f=el.querySelector('[data-autonext],[data-autook],.au-x');if(f)f.focus();}
function autoClose(){const el=document.getElementById('autom');if(el)el.remove();document.body.style.overflow='';}
function autoStrip(){if(!LAB('auto')||S.offer<3)return'';const L=PRED.filter(p=>p.conf>=2);if(!L.length)return'';
  return `<section class="aust">${ic('sparkle',18)}<div class="aust-t"><b>Maintenance automatique</b><span>${L.map(p=>{const A=S.AUTO[p.i],lab=!A?'à organiser':A.st>4?'au planning':A.st===4?'en attente du client':'en préparation';return `<button class="linkbtn" data-autogo="${p.i}">${esc(boat(p.id).name)} · ${esc(p.t.toLowerCase())}</button> <span class="muted">(${lab})</span>`;}).join(' · ')}</span></div></section>`;}

/* ---------- points d'entrée ---------- */
const labBtns=id=>`${LAB('chat')?`<button class="btn btn-ghost" data-chatgo="${id}">${ic('msg',16)} Parler au bateau</button>`:''}${LAB('carnet')?`<button class="btn btn-ghost" data-cargo="${id}">${ic('award',16)} Carnet de santé</button>`:''}`;
{const cm46=cMore;cMore=function(id){let h=cm46(id);if(!V[id])return h;const add=`${LAB('chat')?`<button class="cm-i" data-chatgo="${id}">${ic('msg',16)}<span>Parler au bateau</span></button>`:''}${LAB('carnet')?`<button class="cm-i" data-cargo="${id}">${ic('award',16)}<span>Carnet de santé</span></button>`:''}`;return h.replace('<div class="cmore-m">','<div class="cmore-m">'+add);};}
{const r46=render;render=function(){r46.apply(this,arguments);
  if(route()!=='capteurs')return;
  if(S.capBoat&&V[S.capBoat]){const hd=document.querySelector('.ctophd');if(hd&&!hd.querySelector('.labb')){const a=hd.querySelector('a[data-go-boat]');if(a)a.insertAdjacentHTML('beforebegin',`<span class="labb">${labBtns(S.capBoat)}</span>`);}}
  else{const h1=[...document.querySelectorAll('.top .h1')].find(x=>x.textContent.trim()==='Capteurs');if(h1&&LAB('chat')&&!document.querySelector('.top [data-chatgo]')){const t=h1.parentElement;t.insertAdjacentHTML('beforeend',`<button class="btn btn-ghost chtop" data-chatgo="">${ic('msg',16)} Parler à un bateau</button>`);}
    const w=document.querySelector('.wrap>.role-intro');if(w&&!document.querySelector('.aust')){const s=autoStrip();if(s)w.insertAdjacentHTML('afterend',s);}}};}
{const pp46=pmPanel;pmPanel=function(id){const h=pp46(id);if(!h||!(LAB('chat')||LAB('carnet')))return h;return h.replace('<div class="seg pp-tabs"',`<div class="pp-lab">${labBtns(id)}</div><div class="seg pp-tabs"`);};}

document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;let a;
  if(t.closest('[data-labs]')){S.labsOpen=!S.labsOpen;labsBtn();return;}
  if(a=t.closest('[data-labt]')){const k=a.dataset.labt;S.labs[k]=!S.labs[k];lsSet('sp-labs2',S.labs);S.labsOpen=true;labsBtn();render();if(!LAB('chat'))chatClose();toast(`${LABS.find(x=>x[0]===k)[1]} : ${S.labs[k]?'activé':'désactivé'}`);return;}
  if(S.labsOpen&&!t.closest('.labw')){S.labsOpen=false;labsBtn();}
  if(a=t.closest('[data-chatgo]')){e.preventDefault();e.stopPropagation();chatOpen(a.dataset.chatgo||null);return;}
  if(t.closest('[data-chatx]')){chatClose();return;}
  if(a=t.closest('[data-chatmode]')){S.chatMode=a.dataset.chatmode;lsSet('sp-chatmode',S.chatMode);chatRender(true);return;}
  if(a=t.closest('[data-chatq]')){chatAsk(a.dataset.chatq);return;}
  if(t.closest('[data-chatmic]')){if(S.chatListen)return;S.chatListen=true;chatRender();const c=S.chats[S.chatId]||[],n=c.filter(m=>m.w==='me').length,q=n===0?`${boat(S.chatId).name}, ça va ?`:CH_SUG[n%CH_SUG.length];
    setTimeout(()=>{S.chatListen=false;chatAsk(q);},RMm()?200:1600);return;}
  if(a=t.closest('[data-cargo]')){e.preventDefault();e.stopPropagation();carnetOpen(a.dataset.cargo);return;}
  if(t.closest('[data-carx]')){carnetClose();return;}
  if(a=t.closest('[data-carmode]')){S.carMode=a.dataset.carmode;carnetOpen(S.carId);return;}
  if(t.closest('[data-carprint]')){window.print();return;}
  if(t.closest('[data-carsend]')){toast('Lien du carnet envoyé à l’acheteur (simulé)');return;}
  if(a=t.closest('[data-autogo]')){e.preventDefault();autoOpen(+a.dataset.autogo);return;}
  if(LAB('auto')&&S.offer>=3&&(a=t.closest('[data-pplan]'))&&!t.closest('#autom')){e.preventDefault();e.stopImmediatePropagation();autoOpen(+a.dataset.pplan);return;}
  if(t.closest('[data-autox]')){autoClose();render();return;}
  if(a=t.closest('[data-automode]')){S.autoMode=a.dataset.automode;lsSet('sp-automode2',S.autoMode);const A=S.AUTO[S.autoI];if(A&&S.autoMode==='auto'&&A.st<4)A.st=4;autoOpen(S.autoI);return;}
  if(a=t.closest('[data-autonext]')){const i=+a.dataset.autonext,A=autoGet(i);A.st=Math.min(4,A.st+1);autoOpen(i);toast(A.st===4?'Créneau envoyé dans l’app du client':'Pièce réservée');return;}
  if(a=t.closest('[data-autook]')){const i=+a.dataset.autook,A=autoGet(i),P=PRED[i],b=boat(P.id);A.st=5;S.pplanned[i]=true;
    PLAN.push({d:A.slot.short,b:P.id,t:P.plan,o:'IA · créneau accepté par le client',st:'ok'});autoOpen(i);
    notify({i:'clock',t:`Nouvelle intervention : ${b.name}`,b:`${P.plan} · ${A.slot.lab}. Le client a accepté.`,who:PEOPLE.technicien.n});return;}
  if(a=t.closest('[data-autoother]')){const i=+a.dataset.autoother,A=autoGet(i);A.slot=autoSlot(i+1+(A.n=(A.n||0)+1));autoOpen(i);toast('Le client demande un autre créneau : nouvelle proposition envoyée');return;}
},true);
document.addEventListener('submit',e=>{if(!e.target.matches('[data-chatform]'))return;e.preventDefault();const i=e.target.querySelector('input');const q=i.value;i.value='';chatAsk(q);setTimeout(()=>{const n=document.getElementById('chatq');if(n)n.focus();},0);});
document.addEventListener('change',e=>{if(e.target.matches&&e.target.matches('[data-chatboat]')){S.chatId=e.target.value;chatOpen(S.chatId);}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(document.getElementById('autom')){autoClose();render();}else if(document.getElementById('carnetm'))carnetClose();else if(document.getElementById('bchat'))chatClose();else if(S.labsOpen){S.labsOpen=false;labsBtn();}}
  if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('[data-labt]')){e.preventDefault();e.target.click();}});

/* ======================= v47 · Tableau de bord sur un écran : à traiter en premier, 4 indicateurs par profil, un graphique, le reste en dessous ======================= */
const MO_L=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const dbDate=()=>{const d=new Date();return `${DJ5[d.getDay()]} ${d.getDate()} ${MO_L[d.getMonth()]}`;};
/* les 4 indicateurs du profil : chiffre, libellé court, tendance, où mène le clic */
function dbKpis(){const r=S.role,A=alerts().length,F=fleetB(),pb=F.filter(b=>anyState(b.id)!=='ok'),orph=pb.filter(b=>orphH(b.id)>24).length;
  const ms=mainSeries(),W=ms.val||[],dw=(W[W.length-1]||0)-(W[W.length-2]||0),sg=n=>(n>0?'+':'')+n;
  if(r==='technicien'){const arr=retItems().filter(x=>!x.back).length;return [
    [pb.length,'alertes à traiter',orph?`dont ${orph} sans personne`:'toutes prises en charge','cap'],
    [F.filter(b=>!online(b.id)).length,'boîtiers hors ligne','données en retard','gsm'],
    [Math.min(PLAN.length,2),'interventions du jour','au planning','suivi'],
    [arr,'arrivées du jour',arr?`${arr} bateau${arr>1?'x':''} avec un point à voir`:'aucune','suivi']];}
  if(r==='atelier'){const due=F.filter(b=>{const v=V[b.id];return v.next!=null&&v.eh!=null&&v.next-v.eh<=10;}).length;return [
    [due,'révisions dues sous 7 jours','d’après les heures moteur','eh'],
    [PLAN.length,'interventions prévues','sur 2 semaines','tab:plan'],
    [3,'pièces à commander','cette semaine','tab:pieces'],
    [6,'bateaux en hivernage','2 de plus qu’en octobre','bateaux']];}
  if(r==='commercial'){const O=oppList(),sent=Object.keys(S.sent||{}).length;return [
    [O.length,'capteurs à proposer','repérés par les capteurs','cap'],
    [4+sent,'propositions envoyées','ce mois-ci','messages'],
    [`${nf(W[W.length-1]||0)} €`,'ventes du mois',`${nf(W[W.length-2]||0)} € en octobre`,'concession'],
    [8,'bateaux en stock à déclarer','avant le 30 novembre','stock']];}
  return [[pb.length,'alertes ouvertes',`${sg(dw)} cette semaine`,'cap'],
    ['3 h 20','prise en charge moyenne','−40 min sur une semaine','suivi'],
    ['4 / 9','réglées avant l’appel du client','12 alertes, 9 réglées cette semaine','suivi'],
    [2,'ventes issues des capteurs','1 840 € ce mois-ci','concession']];}
/* « À traiter » : 5 lignes max, une action par ligne */
function dbTodo(){const r=S.role;
  if(r==='commercial'){const O=oppList();return {n:O.length,sub:'',all:'cap',rows:O.slice(0,5).map(o=>{const b=boat(o.b);return {st:o.sv||'warn',name:b.name,id:b.id,txt:`${o.sig} : proposer ${o.p.charAt(0).toLowerCase()+o.p.slice(1)}`,when:o.pr,tag:'',act:`<button class="btn btn-out" data-propose="${b.id}|opp|${encodeURIComponent(o.p)}">Proposer</button>`};})};}
  if(r==='atelier'){const F=fleetB().filter(b=>{const v=V[b.id];return v.next!=null&&v.eh!=null&&v.next-v.eh<=10;}).sort((a,c)=>(V[a.id].next-V[a.id].eh)-(V[c.id].next-V[c.id].eh));
    const rows=F.map(b=>({st:'warn',name:b.name,id:b.id,txt:`Révision ${nf(V[b.id].next)} h à planifier`,when:`dans ${V[b.id].next-V[b.id].eh} h moteur`,tag:'',act:`<a class="btn btn-out" href="#capteurs" data-capboat="${b.id}">Planifier</a>`}))
      .concat(PLAN.map(p=>{const b=boat(p.b);return {st:p.st==='crit'?'crit':p.st==='ok'?'ok':'warn',name:b.name,id:b.id,txt:p.t,when:p.d,tag:'',act:`<a class="btn btn-ghost" href="#capteurs" data-capboat="${b.id}">Voir</a>`};}));
    return {n:rows.length,sub:'',all:'tab:plan',rows:rows.slice(0,5)};}
  const L=fleetB().filter(b=>anyState(b.id)!=='ok').map(b=>({b,w:anyState(b.id)})).sort(parcCmp),orph=L.filter(x=>orphH(x.b.id)>24).length;
  return {n:L.length,sub:orph?`dont ${orph} sans personne`:'',all:'cap',rows:L.slice(0,5).map(({b,w})=>{const v=V[b.id],t=pbTop(b.id),o=orphH(b.id)>24,s=S.suivi[b.id];
    return {st:w,name:b.name,id:b.id,txt:t?`${t.n} : ${t.main(v)}`:'',when:t&&(v.since||{})[t.k]||`depuis ${pbAgeTxt(b.id)}`,
      tag:o?`<span class="dbt-tag">${ic('user',14)} Sans personne · ${Math.floor(orphH(b.id)/24)} j</span>`:s?`<span class="dbt-who">${esc(s.who.split(' ')[0])} · ${esc(SU[s.st].toLowerCase())}</span>`:'',
      act:s?`<a class="btn btn-ghost" href="#capteurs" data-capboat="${b.id}">Voir</a>`:`<button class="btn btn-out" data-sutake="${b.id}">Je m’en occupe</button>`};})};}
function dbTodoHTML(){const T=dbTodo();
  return `<section class="dbc dbtodo" aria-labelledby="dbtt"><div class="dbc-h"><h2 id="dbtt">À traiter</h2><span class="muted">${T.n}${T.sub?` · ${T.sub}`:''}</span><button class="linkbtn dbc-all" data-dkgo="${T.all}">Tout voir (${T.n})</button></div>
    ${T.rows.length?`<ul class="dbt">${T.rows.map(x=>`<li><span class="dbt-dot is-${x.st}" aria-label="${STL[x.st]||''}"></span><span class="dbt-m"><span class="dbt-1"><a href="#capteurs" data-capboat="${x.id}"><b>${esc(x.name)}</b></a> <span>${esc(x.txt)}</span></span><span class="dbt-2">${esc(x.when||'')}${x.tag?' · ':''}${x.tag}</span></span><span class="dbt-a">${x.act}</span></li>`).join('')}</ul>`:'<p class="fempty">Rien à traiter : tout est en ordre.</p>'}
    ${S.role==='technicien'&&retItems().filter(x=>!x.back).length?`<button class="dbt-arr" data-dkgo="suivi">${ic('anchor',16)} ${retItems().filter(x=>!x.back).length} bateaux rentrent aujourd’hui avec un point à voir ${ic('chev',14)}</button>`:''}</section>`;}
/* le bloc propre à chaque version (rangée 3, à droite) */
function dbSide(){const st=S.dstyle||'classique';
  if(st==='synthese'){const s=mainSeries();return `<section class="dbc dbside"><div class="dbc-h"><h2>${esc(s.t)}</h2><span class="muted">${s.per==='Mois'?'8 derniers mois':'8 dernières semaines'}</span></div><div class="dbbig"><b>${esc(s.big)}</b><span>${esc(s.vs)}</span></div>${pillChart(s)}</section>`;}
  if(st==='activite')return `<section class="dbc dbside" id="dbmove"></section>`;
  if(st==='pilotage'){if(S.offer<3)return `<section class="dbc dbside dbia"><div class="dbc-h"><h2>Analyse du jour</h2>${offBadge(3)}</div><p class="muted">Chaque matin, l’IA résume la nuit et propose 3 actions.</p><div class="plock"><div class="plock-in" aria-hidden="true" inert><ol class="dbia-l"><li>Appeler un client pour une prise de quai</li><li>Envoyer un guide « boîtier hors ligne »</li><li>Planifier une révision</li></ol></div><div class="plock-o"><button class="btn btn-pri" data-offers>Découvrir l’offre</button></div></div></section>`;
    const L=aiSuggest().slice(0,3);return `<section class="dbc dbside dbia"><div class="dbc-h"><h2>Ce matin : ${L.length} action${L.length>1?'s':''}</h2>${offBadge(3)}</div><ol class="dbia-l">${L.map(a=>`<li>${esc(a.t)}</li>`).join('')}</ol><button class="linkbtn" data-dkgo="below">Voir l’analyse et la tendance ${ic('chev',14)}</button></section>`;}
  const T=TABS[S.role]();return `<section class="dbc dbside"><div class="dbc-h"><h2>En détail</h2><span class="muted">touchez une case pour l’ouvrir en dessous</span></div><div class="dbcases">${T.map(x=>`<button class="dbcase ${S.dtab[S.role]===x.id?'on':''}" data-dtab="${x.id}" aria-pressed="${S.dtab[S.role]===x.id}"><span>${esc(x.l)}</span><b>${esc(String(x.v))}</b>${x.st&&x.st!==''?`<span class="dbt-dot is-${x.st}" aria-label="${STL[x.st]||''}"></span>`:''}</button>`).join('')}</div></section>`;}
{const vd47=vDashboard;vDashboard=function(){const inner=vd47(),t=document.createElement('div');t.innerHTML=inner;const st=S.dstyle||'classique';
  t.querySelectorAll('.top,.role-intro,.orc').forEach(e=>e.remove());
  if(st==='classique')t.querySelectorAll('.wrap>.grid.g4').forEach(e=>e.remove());
  if(st==='synthese')t.querySelectorAll('.dsyn').forEach(e=>e.remove());
  const w=t.querySelector('.wrap'),below=w?w.innerHTML:t.innerHTML,K=dbKpis();
  return `<div class="top dbtop"><div class="h1">Tableau de bord</div><span class="dbdate">${dbDate()} · vue ${roleOf(S.role).l.toLowerCase()}</span>${roleTabs()}${dvBtn()}</div>
  <div class="wrap dbw"><div class="dbk">${K.map(([v,l,tr,go])=>`<button class="dbki" data-dkgo="${go}"><b>${esc(String(v))}</b><span class="dbki-l">${esc(l)}</span><span class="dbki-t">${esc(tr)}</span></button>`).join('')}</div>
    <div class="db3">${dbTodoHTML()}${dbSide()}</div>
    <div class="dbelow" id="dbbelow">${below}</div></div>`;};}
/* Activité : la semaine monte dans la rangée 3 */
{const r47=render;render=function(){r47.apply(this,arguments);if(route()!=='dashboard')return;const m=document.getElementById('dbmove'),wk=document.querySelector('#dbbelow .dweek');if(m&&wk){m.replaceWith(wk);wk.classList.add('dbc','dbside');}};}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-dkgo]');if(!a)return;e.preventDefault();const k=a.dataset.dkgo;
  const cap=(fn)=>{S.capBoat=null;fn&&fn();if(route()==='capteurs')render();else location.hash='#capteurs';};
  if(k==='below'){const b=document.getElementById('dbbelow');if(b)b.scrollIntoView({behavior:RMm()?'auto':'smooth'});return;}
  if(k.startsWith('tab:')){S.dtab[S.role]=k.slice(4);render();const b=document.getElementById('dbbelow');if(b)b.scrollIntoView({behavior:RMm()?'auto':'smooth'});return;}
  if(k==='cap')return cap(()=>{S.cview=S.cview==='carte'||S.cview==='suivi'?'cartes':S.cview;S.cf='all';S.dev=null;});
  if(k==='suivi')return cap(()=>{S.cview='suivi';});
  if(k==='gsm'||k==='eh')return cap(()=>{S.cview='cartes';S.cf='all';S.dev=k;});
  location.hash='#'+k;},true);
/* « Je m'en occupe » depuis le tableau de bord : on redessine */
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.dbtodo [data-sutake]'))setTimeout(render,0);},true);

/* ======================= v48 · Tableau de bord en UN écran : pas de défilement, le reste dans un panneau latéral ou dans sa page ======================= */
S.dbp=null;
const isAlertCase=x=>/alerte/i.test(x.l);
/* « À traiter » : les lignes s'ajustent à la place, le surplus devient « + N autres » */
function dbTodoHTML2(){const T=dbTodo(),all=dbTodoAll();
  return `<section class="dbc dbtodo" aria-labelledby="dbtt"><div class="dbc-h"><h2 id="dbtt">À traiter</h2><span class="muted">${T.n}${T.sub?` · ${T.sub}`:''}</span></div>
    ${all.length?`<ul class="dbt dbfit">${all.map(x=>`<li><span class="dbt-dot is-${x.st}" aria-label="${STL[x.st]||''}"></span><span class="dbt-m"><span class="dbt-1"><a href="#capteurs" data-capboat="${x.id}"><b>${esc(x.name)}</b></a> <span>${esc(x.txt)}</span></span><span class="dbt-2">${esc(x.when||'')}${x.tag?' · ':''}${x.tag}</span></span><span class="dbt-a">${x.act}</span></li>`).join('')}</ul>`:'<p class="fempty">Rien à traiter : tout est en ordre.</p>'}
    <div class="dbc-f"><span class="dbmore muted"></span><button class="linkbtn" data-dkgo="${T.all}">Tout voir (${T.n}) ${ic('chev',14)}</button></div></section>`;}
/* même liste que dbTodo, sans la limite à 5 (la place décide) */
function dbTodoAll(){return dbTodo().rows;}
function miniTrendSvg(){const s=mainSeries(),v=s.val.slice(-8),mx=Math.max(...v,1),mn=Math.min(...v,0),W=300,H=90,X=i=>6+i/(v.length-1)*(W-12),Y=x=>H-8-(x-mn)/(mx-mn||1)*(H-24);
  return `<svg class="dbmini" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(s.t)} sur 8 ${s.per==='Mois'?'mois':'semaines'} : ${v.join(', ')}"><polyline points="${v.map((x,i)=>X(i)+','+Y(x)).join(' ')}" fill="none" stroke="var(--blue)" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${X(v.length-1)}" cy="${Y(v[v.length-1])}" r="4" fill="var(--blue)"/></svg>`;}
function dbSide2(){const st=S.dstyle||'classique';
  if(st==='synthese'){const s=mainSeries();return `<section class="dbc dbside"><div class="dbc-h"><h2>${esc(s.t)}</h2><span class="muted">${s.per==='Mois'?'8 derniers mois':'8 dernières semaines'}</span></div><div class="dbbig"><b>${esc(s.big)}</b><span>${esc(s.vs)}</span></div><div class="dbgrow">${pillChart(s)}</div></section>`;}
  if(st==='activite')return `<section class="dbc dbside"><div class="dbc-h"><h2>Planning du jour</h2><span class="muted">${PLAN.length} intervention${PLAN.length>1?'s':''}</span></div>
      <ul class="dbt dbfit">${PLAN.map(p=>{const b=boat(p.b);return `<li><span class="dbt-dot is-${p.st==='crit'?'crit':p.st==='ok'?'ok':'warn'}"></span><span class="dbt-m"><span class="dbt-1"><b>${esc(p.d)}</b> <a href="#capteurs" data-capboat="${b.id}">${esc(b.name)}</a></span><span class="dbt-2">${esc(p.t)}</span></span></li>`;}).join('')}</ul>
      <div class="dbc-f"><span class="dbmore muted"></span><button class="linkbtn" data-dbp="act">Activité de la semaine ${ic('chev',14)}</button></div></section>`;
  if(st==='pilotage'){if(S.offer<3)return `<section class="dbc dbside dbia"><div class="dbc-h"><h2>Analyse du jour</h2>${offBadge(3)}</div><p class="muted">Chaque matin, l’IA résume la nuit et propose 3 actions.</p><div class="plock"><div class="plock-in" aria-hidden="true" inert><ol class="dbia-l"><li>Appeler un client pour une prise de quai</li><li>Envoyer un guide « boîtier hors ligne »</li><li>Planifier une révision</li></ol></div><div class="plock-o"><button class="btn btn-pri" data-offers>Découvrir l’offre</button></div></div></section>`;
    const L=aiSuggest().slice(0,3);return `<section class="dbc dbside dbia"><div class="dbc-h"><h2>Ce matin : ${L.length} action${L.length>1?'s':''}</h2>${offBadge(3)}</div><ol class="dbia-l">${L.map(a=>`<li>${esc(a.t)}</li>`).join('')}</ol><div class="dbgrow dbminiw">${miniTrendSvg()}</div><div class="dbc-f"><span></span><button class="linkbtn" data-dbp="pil">Voir l’analyse complète ${ic('chev',14)}</button></div></section>`;}
  const T=TABS[S.role]().filter(x=>!isAlertCase(x)),show=T.slice(0,3),rest=T.length-3;
  return `<section class="dbc dbside"><div class="dbc-h"><h2>En détail</h2><span class="muted">s’ouvre sur le côté</span></div><div class="dbcases">${show.map(x=>`<button class="dbcase" data-dbp="case:${x.id}"><span>${esc(x.l)}</span><b>${esc(String(x.v))}</b>${x.st?`<span class="dbt-dot is-${x.st}" aria-label="${STL[x.st]||''}"></span>`:''}${ic('chev',16)}</button>`).join('')}</div>
    ${rest>0?`<div class="dbc-f"><span></span><button class="linkbtn" data-dbp="cases">+ ${rest} autre${rest>1?'s':''} ${ic('chev',14)}</button></div>`:''}</section>`;}
vDashboard=function(){const K=dbKpis();
  return `<div class="top dbtop"><div class="h1">Tableau de bord</div><span class="dbdate">${dbDate()} · vue ${roleOf(S.role).l.toLowerCase()}</span>${roleTabs()}${dvBtn()}</div>
  <div class="dbw1" id="dbw1"><div class="dbk">${K.map(([v,l,tr,go])=>`<button class="dbki" data-dkgo="${go}"><b>${esc(String(v))}</b><span class="dbki-l">${esc(l)}</span><span class="dbki-t">${esc(tr)}</span></button>`).join('')}</div>
    <div class="db3b">${dbTodoHTML2()}${dbSide2()}</div></div>`;};
/* panneau latéral (480 px, par-dessus la page) : détail d'une case, activité de la semaine, analyse complète */
function dbPanelHTML(k){const T=TABS[S.role]();
  if(k.startsWith('case:')){const x=T.find(y=>y.id===k.slice(5))||T[0];return [x.l,`<div class="dbp-nav">${T.map(y=>`<button class="fchip" data-dbp="case:${y.id}" aria-pressed="${y.id===x.id}">${esc(y.l)}</button>`).join('')}</div>${x.body()}`];}
  if(k==='cases')return ['Toutes les cases',`<div class="dbcases">${T.map(y=>`<button class="dbcase" data-dbp="case:${y.id}"><span>${esc(y.l)}</span><b>${esc(String(y.v))}</b>${ic('chev',16)}</button>`).join('')}</div>`];
  if(k==='act')return ['Activité de la semaine',dbPart(vActivite(),['.dweek'])];
  if(k==='pil')return ['Analyse du jour',dbPart(vPilotage(),['.aic','.dpil-r > *'])];
  return ['',''];}
function dbPanel(){let el=document.getElementById('dbpanel');if(!S.dbp||route()!=='dashboard'){if(el)el.remove();return;}
  if(!el){el=document.createElement('aside');el.id='dbpanel';el.setAttribute('role','dialog');document.body.appendChild(el);}
  const st=(el.querySelector('.dbp-b')||{}).scrollTop||0,[t,h]=dbPanelHTML(S.dbp);el.setAttribute('aria-label',t);
  el.innerHTML=`<div class="dbp-h"><h2>${esc(t)}</h2><button class="btn btn-ghost btn-icon" data-dbpx aria-label="Fermer" title="Fermer">${ic('x',18)}</button></div><div class="dbp-b">${h}</div>`;
  el.querySelector('.dbp-b').scrollTop=st;if(document.querySelector('.dpil'))pilAnimate();}
/* hauteur de la zone = la fenêtre ; les listes gardent les lignes qui tiennent */
function dbFit(){const w=document.getElementById('dbw1');if(!w)return;const m=document.getElementById('main');if(m)m.scrollTop=0;
  w.style.height=Math.max(260,innerHeight-w.getBoundingClientRect().top-24)+'px';
  w.querySelectorAll('.dbfit').forEach(ul=>{const L=[...ul.children];L.forEach(li=>li.hidden=false);let n=L.length;while(n>1&&ul.scrollHeight>ul.clientHeight+1){L[--n].hidden=true;}
    const f=ul.parentElement.querySelector('.dbmore');if(f)f.textContent=L.length>n?`+ ${L.length-n} autre${L.length-n>1?'s':''}`:'';});
  checkDashboardFits();}
function checkDashboardFits(){const main=document.getElementById('dbw1'),pg=document.getElementById('main')||document.scrollingElement;if(!main)return;
  const over=Math.max(main.scrollHeight-main.clientHeight,pg.scrollHeight-pg.clientHeight,document.scrollingElement.scrollHeight-innerHeight);
  window.__dbOver=over>0?over:0;if(over>0)console.warn(`Tableau de bord trop long de ${over}px (version ${S.dstyle}, profil ${S.role})`);}
{const r48=render;render=function(){r48.apply(this,arguments);document.body.classList.toggle('is-db',route()==='dashboard');if(route()==='dashboard'){dbFit();}dbPanel();};}
addEventListener('resize',()=>{if(route()==='dashboard')dbFit();});
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;let a;
  if(a=t.closest('[data-dbp]')){e.preventDefault();e.stopPropagation();S.dbp=a.dataset.dbp;dbPanel();const b=document.querySelector('#dbpanel [data-dbpx]');if(b)b.focus();return;}
  if(t.closest('[data-dbpx]')){S.dbp=null;dbPanel();return;}},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.dbp){S.dbp=null;dbPanel();}});

/* ======================= v49 · Tableau de bord « Aperçu » : une page, des infos utiles, sans défilement ======================= */
DSTYLES.unshift(['apercu','grid','Aperçu','Une page : question au parc, raccourcis, 4 chiffres, à traiter, tendance et journal']);
try{if(!localStorage.getItem('sp-apercu')){S.dstyle='apercu';localStorage.setItem('sp-dstyle','apercu');localStorage.setItem('sp-apercu','1');}}catch(_){S.dstyle='apercu';}
S.apTab=null;
/* petits visuels des chiffres */
function apGauge(p){const n=28,a0=Math.PI,on=Math.round(p/100*n);let g='';for(let i=0;i<n;i++){const a=a0-i/(n-1)*Math.PI,c=Math.cos(a),s=Math.sin(a);g+=`<line x1="${60+c*38}" y1="${50-s*38}" x2="${60+c*48}" y2="${50-s*48}" class="${i<on?'apg-on':'apg-off'}"/>`;}return `<svg class="apv" viewBox="0 0 120 56" aria-hidden="true">${g}</svg>`;}
function apBars(v){const mx=Math.max(...v,1),n=v.length,w=120/n;return `<svg class="apv" viewBox="0 0 120 56" aria-hidden="true">${v.map((x,i)=>`<rect x="${i*w+w*.22}" y="${54-x/mx*48}" width="${w*.56}" height="${Math.max(2,x/mx*48)}" rx="2" class="${i===n-1?'apb-on':'apb-off'}"/>`).join('')}</svg>`;}
function apTicks(on,tot){tot=Math.max(1,Math.min(tot,24));on=Math.min(on,tot);const w=120/tot;return `<svg class="apv" viewBox="0 0 120 56" aria-hidden="true">${Array.from({length:tot},(_,i)=>`<rect x="${i*w+w*.2}" y="14" width="${w*.6}" height="36" rx="2" class="${i<on?'apb-on':'apb-off'}"/>`).join('')}</svg>`;}
function apKpis(){const r=S.role,F=fleetB(),ok=F.filter(b=>anyState(b.id)==='ok').length,pct=Math.round(ok/Math.max(1,F.length)*100),pb=F.length-ok,on=F.filter(b=>online(b.id)).length,ms=mainSeries(),W=ms.val.slice(-8);
  const health=['Santé du parc','bateaux sans problème',`${pct}`,'%',pct>=70?'Stable':'À surveiller',apGauge(pct),'cap'];
  const due=F.filter(b=>{const v=V[b.id];return v.next!=null&&v.eh!=null&&v.next-v.eh<=10;}).length,arr=retItems().filter(x=>!x.back).length;
  if(r==='technicien')return [['Alertes à traiter','8 dernières semaines',pb,'',`${F.filter(b=>orphH(b.id)>24).length} sans personne`,apBars(W),'cap'],['Boîtiers en ligne','en ce moment',on,`/${F.length}`,`${F.length-on} hors ligne`,apTicks(on,F.length),'gsm'],['Arrivées du jour','en mer avec un point à voir',arr,'','au retour',apTicks(arr,6),'suivi'],health];
  if(r==='atelier')return [['Révisions dues','sous 7 jours',due,'','d’après les heures moteur',apTicks(due,8),'eh'],['Interventions','sur 2 semaines',PLAN.length,'','au planning',apBars([1,0,2,1,1,0,PLAN.length]),'tab:plan'],['Pièces à commander','cette semaine',3,'','avant jeudi',apTicks(3,6),'tab:pieces'],health];
  if(r==='commercial'){const O=oppList();return [['Ventes du mois','capteurs et services',nf(W[W.length-1]),' €',`${nf(W[W.length-2])} € en octobre`,apBars(W),'concession'],['À proposer','repérés par les capteurs',O.length,'','ventes possibles',apTicks(O.length,12),'cap'],['Propositions','envoyées ce mois-ci',4+Object.keys(S.sent||{}).length,'','2 acceptées',apTicks(2,4+Object.keys(S.sent||{}).length),'messages'],['Stock à déclarer','avant le 30 novembre',8,'','bateaux',apTicks(8,12),'stock']];}
  return [health,['Alertes ouvertes','8 dernières semaines',pb,'',`${W[W.length-1]} cette semaine`,apBars(W),'cap'],['Réglées avant l’appel','cette semaine',4,'/9','du client',apTicks(4,9),'suivi'],['Boîtiers en ligne','en ce moment',on,`/${F.length}`,`${F.length-on} hors ligne`,apTicks(on,F.length),'gsm']];}
/* raccourcis du profil */
function apQuick(){const r=S.role,c=(i,t,s,a)=>`<button class="apq" ${a}><span class="apq-i">${ic(i,18)}</span><span><b>${t}</b><span>${s}</span></span>${ic('chev',16)}</button>`;
  if(r==='technicien')return [c('clip','Suivi du travail','qui s’occupe de quoi','data-dkgo="suivi"'),c('pin','Préparer la tournée','cocher les bateaux du port','data-apgo="tour"'),c('msg','Parler à un bateau','« Princess 2, ça va ? »','data-chatgo=""')];
  if(r==='atelier')return [c('clock','Planning','interventions à venir','data-dbp="act"'),c('gauge','Révisions','heures moteur du parc','data-dkgo="eh"'),c('sparkle','Maintenance auto','pièces et créneaux','data-apgo="auto"')];
  if(r==='commercial')return [c('target','Ventes à proposer','repérées par les capteurs','data-dkgo="cap"'),c('award','Carnet de santé','preuve pour la revente','data-cargo="b2"'),c('clip','Déclarer le stock','8 bateaux à faire','data-dkgo="stock"')];
  return [c('alert','Alertes du parc','les problèmes en premier','data-dkgo="cap"'),c('clip','Suivi du travail','qui s’occupe de quoi','data-dkgo="suivi"'),c('clip','Déclarer le stock','8 bateaux à faire','data-dkgo="stock"')];}
/* tendance (onglets) */
function apSeries(){const r=S.role,ms=mainSeries(),T=r==='commercial'?[['ventes','Ventes',ms.val.slice(-8),ms.lab.slice(-8),' €']]:[['al','Alertes',ms.val.slice(-8),ms.lab.slice(-8),'']];
  const F=fleetB(),days=7,avg=k=>Array.from({length:days},(_,d)=>{const vals=F.map(b=>{const s=serOf(b.id)[k];return s?s[Math.max(0,s.length-1-(days-1-d)*24)]:null;}).filter(x=>x!=null);return +(vals.reduce((a,b)=>a+b,0)/Math.max(1,vals.length)).toFixed(k==='batt'?2:0);});
  const DL=Array.from({length:days},(_,d)=>{const x=new Date(Date.now()-(days-1-d)*864e5);return DJ5[x.getDay()];});
  T.push(['batt','Batteries',avg('batt'),DL,' V'],['hum','Humidité',avg('hum'),DL,' %']);return T;}
function apChart(){const T=apSeries(),cur=T.find(x=>x[0]===S.apTab)||T[0],[k,l,v,lab,u]=cur,n=v.length,mx=Math.max(...v),mn=Math.min(...v),pd=(mx-mn)*.2||1,W=320,H=170,X=i=>14+i/(n-1)*(W-28),Y=x=>14+(mx+pd-x)/(mx-mn+2*pd)*(H-40),last=n-1,f=x=>nf(x,u===' V'?2:0);
  return `<div class="apt-row"><div class="seg apt" role="tablist" aria-label="Tendance">${T.map(([kk,ll])=>`<button role="tab" data-apt="${kk}" aria-selected="${kk===k}" aria-pressed="${kk===k}">${ll}</button>`).join('')}</div><span class="muted">${k==='ventes'?'8 derniers mois':k==='al'?'8 dernières semaines':'7 derniers jours'}</span></div>
    <svg class="apch" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(l)} : ${v.map(f).join(', ')}">
      ${[0,1,2,3].map(i=>`<line x1="0" x2="${W}" y1="${14+i*(H-40)/3}" y2="${14+i*(H-40)/3}" class="apg"/>`).join('')}
      <path d="${v.map((x,i)=>`${i?'L':'M'}${X(i)},${Y(x)}`).join('')}L${X(last)},${H-26}L${X(0)},${H-26}Z" class="apa"/><path d="${v.map((x,i)=>`${i?'L':'M'}${X(i)},${Y(x)}`).join('')}" class="apl"/>
      <line x1="${X(last)}" x2="${X(last)}" y1="${Y(v[last])}" y2="${H-26}" class="apd"/><circle cx="${X(last)}" cy="${Y(v[last])}" r="5" class="apc"/>
      <rect x="${Math.min(W-92,X(last)-92)}" y="${Math.max(0,Y(v[last])-30)}" width="84" height="22" rx="11" class="aptip"/><text x="${Math.min(W-50,X(last)-50)}" y="${Math.max(0,Y(v[last])-30)+15}" text-anchor="middle" class="aptipt">${f(v[last])}${u}</text>
      ${lab.map((t,i)=>`<text x="${X(i)}" y="${H-6}" text-anchor="middle" class="apx ${i===last?'on':''}">${esc(t)}</text>`).join('')}</svg>`;}
/* journal : derniers événements du parc */
function apLog(){const out=[];(S.inbox||[]).slice(0,3).forEach(n=>out.push({st:'ok',i:n.i||'bell',t:n.t,s:n.b,w:suAgo(n.at)}));
  fleetB().filter(b=>anyState(b.id)!=='ok').sort((a,c)=>RANK[anyState(a.id)]-RANK[anyState(c.id)]).forEach(b=>{const t=pbTop(b.id);if(!t)return;out.push({st:t.s[0],i:'alert',t:`${t.n} : ${t.main(V[b.id])}`,s:b.name,w:(V[b.id].since||{})[t.k]||V[b.id].lastSeen,id:b.id});});
  Object.entries(S.suivi||{}).forEach(([id,s])=>{if(boat(id))out.push({st:'ok',i:s.st==='regle'?'check':'user',t:`${SU[s.st]}${s.st==='prevu'&&s.date?' '+suDate(s.date):''}`,s:`${boat(id).name} · ${s.who}`,w:suAgo(s.at),id});});
  return out;}
function vApercu(){const K=apKpis(),T=dbTodo(),L=apLog(),ph={directeur:'Ex. : quels bateaux ont la prise de quai coupée ?',technicien:'Ex. : Princess 2, ça va ?',atelier:'Ex. : révisions de la semaine',commercial:'Ex. : batteries usées à remplacer'}[S.role];
  return `<div class="top dbtop"><div class="h1">Tableau de bord</div><span class="dbdate">${dbDate()} · vue ${roleOf(S.role).l.toLowerCase()}</span>${roleTabs()}${dvBtn()}</div>
  <div class="dbw1 ap" id="dbw1">
    <div class="ap-l">
      <form class="ap-ask" data-apask><span class="ap-ask-i">${ic('sparkle',18)}</span><label class="sr" for="apq">Poser une question sur le parc</label><input id="apq" autocomplete="off" placeholder="${esc(ph)}"><button class="btn btn-pri btn-icon" type="submit" aria-label="Chercher" title="Chercher">${ic('chev',18)}</button></form>
      <div class="apqs">${apQuick().join('')}</div>
      <div class="apks">${K.map(([t,s,v,u,tr,vis,go])=>`<button class="apk" data-dkgo="${go}"><span class="apk-h"><b>${esc(t)}</b><span>${esc(s)}</span></span><span class="apk-v"><b>${esc(String(v))}</b><small>${esc(u)}</small>${tr?`<span class="apk-t">${esc(tr)}</span>`:''}</span>${vis}</button>`).join('')}</div>
      <section class="dbc ap-tab"><div class="dbc-h"><h2>À traiter</h2><span class="muted">${T.n}${T.sub?` · ${T.sub}`:''}</span><span class="dbmore muted" style="margin-left:auto"></span><button class="linkbtn" data-dkgo="${T.all}">Tout voir (${T.n}) ${ic('chev',14)}</button></div>
        <div class="apth" aria-hidden="true"><span>Bateau</span><span>Problème</span><span>Depuis</span><span>Suivi</span><span></span></div>
        <ul class="apt-l dbfit">${T.rows.map(x=>`<li><span class="apt-b"><span class="dbt-dot is-${x.st}" aria-label="${STL[x.st]||''}"></span><a href="#capteurs" data-capboat="${x.id}">${esc(x.name)}</a></span><span class="apt-p">${esc(x.txt)}</span><span class="apt-w">${esc(x.when||'—')}</span><span class="apt-s">${x.tag||'<span class="muted">—</span>'}</span><span class="apt-a">${x.act}</span></li>`).join('')}</ul></section>
    </div>
    <div class="ap-r">
      <section class="dbc ap-ch"><div class="dbc-h"><h2>Tendance</h2></div>${apChart()}</section>
      <section class="dbc ap-log"><div class="dbc-h"><h2>Journal</h2><span class="dbmore muted" style="margin-left:auto"></span></div>
        <ul class="aplog dbfit">${L.map(x=>`<li><span class="aplog-i is-${x.st}">${ic(x.i,16)}</span><span class="aplog-m"><span class="aplog-t">${esc(x.t)}</span><b>${x.id?`<a href="#capteurs" data-capboat="${x.id}">${esc(x.s)}</a>`:esc(x.s)}</b></span><span class="aplog-w">${esc(x.w||'')}</span></li>`).join('')}</ul></section>
    </div></div>`;}
{const vd49=vDashboard;vDashboard=function(){return (S.dstyle||'apercu')==='apercu'?vApercu():vd49();};}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;let a;
  if(a=t.closest('[data-apt]')){S.apTab=a.dataset.apt;const s=document.querySelector('.ap-ch');if(s){s.innerHTML=s.querySelector('.dbc-h').outerHTML+apChart();}return;}
  if(a=t.closest('[data-apgo]')){const k=a.dataset.apgo;if(k==='tour'){S.cview='liste';S.capBoat=null;location.hash='#capteurs';toast('Cochez les bateaux du port, puis « Préparer la tournée »');}if(k==='auto'){const P=PRED.find(p=>p.conf>=2);if(P)autoOpen(P.i);}return;}},true);
document.addEventListener('submit',e=>{if(!e.target.matches('[data-apask]'))return;e.preventDefault();const q=e.target.querySelector('input').value.trim();if(!q)return;
  if(typeof LAB==='function'&&LAB('chat')&&chatBoatIn(q)){chatOpen(chatBoatIn(q).id);chatAsk(q);return;}
  const g=document.getElementById('gq');if(g){g.value=q;GS.q=q;GS.sel=0;GS.global=true;GS.open=true;renderResults();g.focus();}});

/* ======================= Capteurs : encadrés compacts sur une ligne, la carte prend la hauteur restante ======================= */
function pontonBanner(){const L=pontonGroups();if(!L.length)return'';
  return L.map(g=>`<div class="cnote is-warn"><span class="cnote-i">${ic('alert',18)}</span><b class="cnote-t" title="${esc(pgTxt(g))}">${esc(pgTxt(g))}</b>
    <details class="cnote-d"><summary class="linkbtn">Voir les ${g.ids.length}</summary><div class="cnote-m"><b>${esc(g.port)}</b><ul>${g.ids.map(id=>`<li><a href="#capteurs" data-capboat="${id}">${esc(boat(id).name)}</a> · ${esc(berth(id).short)} · ${esc(DEV.find(z=>z.k===g.k).main(V[id]))}</li>`).join('')}</ul></div></details>
    <button class="btn btn-out" data-capi="${esc(g.port)}">${ic('phone',16)} Capitainerie</button></div>`).join('');}
function autoStrip(){if(typeof LAB!=='function'||!LAB('auto')||S.offer<3)return'';const L=PRED.filter(p=>p.conf>=2);if(!L.length)return'';
  const lab=p=>{const A=S.AUTO[p.i];return !A?'à organiser':A.st>4?'au planning':A.st===4?'en attente du client':'en préparation';},todo=L.filter(p=>!S.AUTO[p.i]).length;
  return `<div class="cnote aust"><span class="cnote-i">${ic('sparkle',18)}</span><b class="cnote-t">Maintenance automatique : ${L.length} panne${L.length>1?'s':''} prévue${L.length>1?'s':''}${todo?`, ${todo} à organiser`:''}</b>
    <details class="cnote-d"><summary class="linkbtn">Organiser</summary><div class="cnote-m"><ul>${L.map(p=>`<li><button class="linkbtn" data-autogo="${p.i}">${esc(boat(p.id).name)} · ${esc(p.t.toLowerCase())}</button> <span class="muted">${lab(p)}</span></li>`).join('')}</ul></div></details></div>`;}
/* les deux bandeaux côte à côte, puis la carte jusqu'en bas de l'écran */
function capFit(){if(route()!=='capteurs'||S.capBoat)return;const W=document.querySelector('#view .wrap');if(!W)return;
  const N=[...W.querySelectorAll(':scope > .cnote')];if(N.length&&!W.querySelector(':scope > .cnotes')){const box=document.createElement('div');box.className='cnotes';N[0].before(box);N.forEach(n=>box.appendChild(n));}
  const m=document.querySelector('.pm3');if(m&&!m.classList.contains('is-open')){const h=Math.max(380,innerHeight-m.getBoundingClientRect().top-(document.getElementById('main')||{scrollTop:0}).scrollTop*0-24);m.style.height=h+'px';m.style.minHeight='0';if(typeof PM!=='undefined'&&PM)try{PM.invalidateSize()}catch(_){}}}
{const rcf=render;render=function(){rcf.apply(this,arguments);capFit();};}
addEventListener('resize',()=>capFit());
document.addEventListener('click',e=>{const t=e.target;if(!t.closest||t.closest('.cnote-d'))return;document.querySelectorAll('.cnote-d[open]').forEach(d=>d.open=false);},true);

/* ======================= Essais : capteurs virtuels (option logicielle) et empreinte du propriétaire ======================= */
LABS.push(['virt','Capteurs virtuels','De nouveaux capteurs calculés à partir de ceux qui existent, sans matériel : une option logicielle.'],
  ['habits','Empreinte du propriétaire','Les habitudes de chaque client, et une alerte quand il en sort.']);
['virt','habits'].forEach(k=>{if(S.labs[k]===undefined)S.labs[k]=false;});
const ownerName=b=>{const n=capW(b.owner||'');const f=n.split(' ')[0]||'';return /\.$/.test(f)||f.length<2?n:f;};
/* --- capteurs virtuels --- */
S.virtOn=new Set(lsGet('sp-virton',null)||fleetB().filter(b=>b.id==='b2'||seedOf(b.id+'|virt')%2===0).map(b=>b.id));
function virtVals(id){const v=V[id],s=seedOf(id+'|virt');
  let aut;if(v.battS==null)aut=null;else if(v.quai===true)aut={v:'Branché',d:'Le bateau reçoit le courant du port : la batterie ne se vide pas.',st:'ok'};
  else{const h=ttlH(id,'battS');if(isFinite(h))aut={v:`${Math.round(h)} h`,d:`Batterie à ${nf(v.battS,1)} V qui baisse de ${nf((v.battS-10.5)/h,2)} V par heure.`,st:h<48?'crit':'warn'};
    else{const A=0.6+(s%9)/10,days=Math.max(1,Math.round((v.soc||70)/100*100*0.5/A/24));aut={v:`${days} jours`,d:`Charge ${v.soc||70} %, consommation à bord ${nf(A,1)} A (frigo, veilles).`,st:days<3?'warn':'ok'};}}
  const tc=v.tc!=null?v.tc:12,night=tc-7-s%4,gel={v:night<=0?'Élevé':night<=3||(night<=5&&v.hum>80)?'Moyen':'Faible',d:`Nuit la plus froide prévue : ${night} °C · humidité ${v.hum!=null?nf(v.hum)+' %':'inconnue'}.${night<=3?' Conseil : vidanger l’eau douce ou prévoir l’hivernage.':''}`,st:night<=0?'crit':night<=3?'warn':'ok'};
  const used=atSea(id)||s%3!==1,we={v:used?'Oui':'Non',d:used?`Porte ouverte sam. ${9+s%3} h ${String(10+s%40).padStart(2,'0')}, moteur ${1+s%3} h ${String(10+s%45).padStart(2,'0')}, sortie au large d’après le GPS.`:'Porte fermée, moteur à l’arrêt, bateau resté au port.',st:'ok'};
  return [['Autonomie restante','batterie + consommation','batlow',aut],['Risque de gel','température + humidité','thermo',gel],['Utilisé ce week-end','porte + moteur + GPS','compass',we]].filter(x=>x[3]);}
function virtHTML(id){if(!LAB('virt')||!V[id])return'';const on=S.virtOn.has(id),L=virtVals(id),isCom=S.role==='commercial';
  const body=`<div class="vs-g">${L.map(([n,src,i,x])=>`<div class="vs"><div class="vs-h">${ic(i,18)}<b>${n}</b><span class="vs-v">${esc(x.v)}</span></div><p>${esc(x.d)}</p><small>Calculé à partir de : ${src}</small></div>`).join('')}</div>`;
  return `<section class="blk virt-s"><div class="vs-top"><h4>Capteurs virtuels</h4><span class="chip c-grey">Option logicielle · 4,90 € / mois</span>${on?`<span class="muted">Activée sur ce bateau</span>`:''}</div>
    ${on?body:`<div class="plock"><div class="plock-in" aria-hidden="true" inert>${body}</div><div class="plock-o"><span>Aucun matériel à installer : ces capteurs sont calculés à partir de ceux du bateau.</span>${isCom?`<button class="btn btn-pri" data-propose="${id}|opp|${encodeURIComponent('Option capteurs virtuels (4,90 € / mois)')}">Proposer au client</button>`:`<button class="btn btn-out" data-virton="${id}">Activer l’option (démo)</button>`}</div></div>`}</section>`;}
/* --- empreinte du propriétaire --- */
function habitsOf(id){const b=boat(id),v=V[id],s=seedOf(id+'|hab'),P=1+s%3,day=['le samedi matin','le dimanche après-midi','le vendredi soir'][s%3],plug=8+s%3;
  const last=s%17===0?P*3:(s>>3)%P,breaks=[];
  if(last>=2*P)breaks.push({k:'absent',t:`Pas de visite de ${ownerName(b)} depuis ${last} semaine${last>1?'s':''}, alors que les visites ont lieu toutes les ${P===1?'semaines':P+' semaines'} : bateau peut-être oublié.`});
  if(v.quai===false&&!atSea(id)&&plug>=9&&!pontonGroups().some(g=>g.k==='quai'&&g.ids.includes(id)))breaks.push({k:'quai',t:`${ownerName(b)} branche la prise en partant ${plug} fois sur 10 : cette fois, elle est restée débranchée.`});
  return {P,day,plug,last,breaks,who:ownerName(b)};}
function habitsHTML(id){if(!LAB('habits')||!V[id])return'';const H=habitsOf(id);
  return `<section class="blk hab-s"><div class="vs-top"><h4>Habitudes de ${esc(H.who)}</h4><span class="muted">apprises sur 6 mois de capteurs (porte, moteur, prise de quai)</span></div>
    <ul class="hab-l"><li>${ic('clock',16)}<span>Vient en général <b>${H.day}</b>, toutes les ${H.P===1?'semaines':`<b>${H.P} semaines</b>`}</span></li><li>${ic('user',16)}<span>Dernière visite : <b>${H.last===0?'cette semaine':`il y a ${H.last} semaine${H.last>1?'s':''}`}</b></span></li><li>${ic('plug',16)}<span>Branche la prise en partant : <b>${H.plug} fois sur 10</b></span></li></ul>
    ${H.breaks.map(x=>`<div class="hab-b">${ic('alert',16)}<span>${esc(x.t)}</span><button class="btn btn-out" data-cmsg="${id}|${x.k==='quai'?'quai':''}">${ic('msg',16)} Prévenir</button></div>`).join('')}</section>`;}
function habitsNote(){if(!LAB('habits'))return'';const L=fleetB().map(b=>({b,H:habitsOf(b.id)})).filter(x=>x.H.breaks.length);if(!L.length)return'';
  return `<div class="cnote hab-n"><span class="cnote-i">${ic('user',18)}</span><b class="cnote-t">Habitudes : ${L.length} propriétaire${L.length>1?'s':''} sort${L.length>1?'ent':''} de ${L.length>1?'leurs':'ses'} habitudes</b>
    <details class="cnote-d"><summary class="linkbtn">Voir</summary><div class="cnote-m"><ul>${L.map(x=>`<li><a href="#capteurs" data-capboat="${x.b.id}">${esc(x.b.name)}</a> · ${esc(x.H.breaks[0].t)}</li>`).join('')}</ul></div></details></div>`;}
{const r50=render;render=function(){r50.apply(this,arguments);if(route()!=='capteurs')return;
  if(S.capBoat&&V[S.capBoat]){const w=document.querySelector('.cwrap');if(w&&!w.querySelector('.virt-s,.hab-s')){const h=virtHTML(S.capBoat)+habitsHTML(S.capBoat);if(h){const f=w.querySelector('.cfam');if(f)f.insertAdjacentHTML('beforebegin',h);else w.insertAdjacentHTML('beforeend',h);}}}
  else{const n=habitsNote();if(n&&!document.querySelector('.hab-n')){const box=document.querySelector('#view .wrap > .cnotes');if(box)box.insertAdjacentHTML('beforeend',n);else{const i=document.querySelector('#view .wrap > .role-intro');if(i){i.insertAdjacentHTML('afterend',n);capFit();}}}}};}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-virton]');if(!a)return;S.virtOn.add(a.dataset.virton);lsSet('sp-virton',[...S.virtOn]);render();toast('Option capteurs virtuels activée sur ce bateau');},true);

/* Essais : « Où trouver le bateau » (plan du port) devient une fonction à l'essai */
LABS.push(['plan','Plan du port','« Où trouver le bateau » : sa place sur le plan des pontons, dans le détail du bateau.']);
if(S.labs.plan===undefined)S.labs.plan=false;
{const bb51=berthBanner;berthBanner=function(id){return LAB('plan')?bb51(id):'';};}

/* panneau du tableau de bord : seulement le contenu utile (pas les raccourcis ni les chiffres déjà en haut) */
function dbPart(html,sels){const t=document.createElement('div');t.innerHTML=html;return sels.map(q=>[...t.querySelectorAll(q)].map(e=>e.outerHTML).join('')).join('')||html;}
/* mini-graphique Pilotage : titre, semaines, valeurs, comparaison — un graphique qui se lit seul */
function miniTrendSvg(){const s=mainSeries(),v=s.val.slice(-8),lab=s.lab.slice(-8),n=v.length,mx=Math.max(...v,1),W=320,H=120,L=8,R=8,T=18,B=22,X=i=>L+i/(n-1)*(W-L-R),Y=x=>T+(mx-x)/(mx||1)*(H-T-B),last=v[n-1],prev=v[n-2],d=last-prev,u=s.unit?' '+s.unit:'';
  const name=s.per==='Mois'?'mois':'semaine',fmt=x=>nf(x)+u;
  return `<div class="dbm"><div class="dbm-h"><b>${esc(s.t)} par ${name}</b><span>${fmt(last)} cette ${name} · ${d===0?'stable':(d>0?'+':'−')+nf(Math.abs(d))+u+' par rapport à la précédente'}</span></div>
    <svg class="dbmini" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(s.t)} sur les ${n} dernières ${name}s : ${v.map((x,i)=>lab[i]+' '+fmt(x)).join(', ')}">
      <line x1="${L}" x2="${W-R}" y1="${H-B}" y2="${H-B}" class="dbm-ax"/>
      ${v.map((x,i)=>`<rect x="${X(i)-9}" y="${Y(x)}" width="18" height="${Math.max(2,H-B-Y(x))}" rx="3" class="${i===n-1?'dbm-on':'dbm-off'}"/><text x="${X(i)}" y="${Y(x)-4}" text-anchor="middle" class="dbm-v ${i===n-1?'on':''}">${nf(x)}</text><text x="${X(i)}" y="${H-6}" text-anchor="middle" class="dbm-x ${i===n-1?'on':''}">${esc(lab[i])}</text>`).join('')}</svg></div>`;}

/* ======================= Grille : cartes avec icônes (bateau, lieu, action conseillée, pastilles des capteurs à regarder) ======================= */
I.nav='<path d="M3 11L22 2L13 21L11 13L3 11Z"/>';
const placeTxt=id=>{const B=berth(id);if(V[id]&&atSea(id))return [`En navigation ${gps(id).where.replace(/^Au large/,'au large')}`,'nav'];return [B.port.replace(' · ',', '),'anchor'];};
function actTxt(id){if(!V[id]){const p=anyProb(id);return p?p.txt:'';}const bad=devicesOf(id).filter(d=>d.s[0]!=='ok');if(!bad.length)return'';
  if(bad.length>=6)return `${bad.length} capteurs à vérifier`;const r=typeof boatRecos==='function'?boatRecos(id)[0]:null;return r?r.t:`Vérifier : ${bad[0].n.toLowerCase()}`;}
function card3(id,name){const v=V[id],[pl,pi]=placeTxt(id),a=actTxt(id),bad=v?devicesOf(id).filter(d=>d.s[0]!=='ok').sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]]):[];
  return `<article class="gc" data-capboat="${id}"><div class="gc-h"><span class="gc-b">${ic('boat',18)}</span><a class="gc-n" href="#capteurs" data-capboat="${id}">${esc(name)}</a>${cMore(id)}</div>
    <div class="gc-p">${ic(pi,14)}<span>${esc(pl)}</span></div>
    ${a?`<span class="gc-a">${ic('sparkle',14)}<span>${esc(a)}</span></span>`:''}
    ${bad.length?`<div class="gc-d">${bad.slice(0,6).map(d=>`<span class="bdot" data-gosen="${id}|${d.k}" role="button" tabindex="0" aria-label="${esc(d.n)} : ${esc(d.main(v))}, ${STL[d.s[0]]}" data-tip="${esc(d.main(v))} · ${esc(d.s[1])}|${esc(name)} · ${esc(d.n)}">${sDot(d.k,v,d.s[0],44)}</span>`).join('')}${bad.length>6?`<span class="muted">+${bad.length-6}</span>`:''}</div>`:''}</article>`;}
function gridV2(rows,RL){const rl=RL.filter(x=>S.cf==='all'||x.w===S.cf),all=rows.map(r=>[r.b.id,r.b.name]).concat(S.cf==='sea'||S.cf==='pred'?[]:rl.map(x=>[x.R.id,x.R.name])),shown=all.slice(0,S.clim+5);
  return `<div class="gcg">${shown.map(([id,n])=>card3(id,n)).join('')}</div>${all.length>shown.length?`<button class="btn btn-ghost more" data-cmore>Afficher 15 bateaux de plus · ${all.length-shown.length} restants</button>`:''}`;}

/* ======================= Barre « Prototype » masquée par défaut, petit bouton discret pour l'afficher ======================= */
S.tbOn=lsGet('sp-tb',false)===true;
function tbApply(){document.body.classList.toggle('tb-off',!S.tbOn);const l=S.tbOn?'Masquer les réglages du prototype':'Afficher les réglages du prototype (profil, offre, essais, versions)';
  document.querySelectorAll('[data-tbtog]').forEach(b=>{b.setAttribute('aria-pressed',S.tbOn);b.title=l;b.setAttribute('aria-label',l);b.innerHTML=ic(S.tbOn?'x':'gear',18);});}
function tbBtn(){document.querySelectorAll('.side > .logo, .mobbar').forEach(h=>{if(h.querySelector('[data-tbtog]'))return;const b=document.createElement('button');b.className='tbtog';b.type='button';b.dataset.tbtog='';h.appendChild(b);});tbApply();}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-tbtog]');if(!b)return;S.tbOn=!S.tbOn;lsSet('sp-tb',S.tbOn);tbApply();dispatchEvent(new Event('resize'));},true);
tbBtn();

/* ======================= Phases : Exploratoire (toutes les idées) / Prod (proposition de ce qui part en production) ======================= */
const PHASE=/\/prod\//.test(location.pathname)?'prod':'explo';
const PHASES=[['explo','Exploratoire','Toutes les idées, à tester et à discuter'],['prod','Prod','Proposition de ce qui doit être mis en production']];
const phaseHref=k=>verBase()+(k==='prod'?'prod/':'')+'index.html'+location.hash;
document.title=(PHASE==='prod'?'Prod · ':'Exploratoire · ')+document.title.replace(/^(Prod|Exploratoire) · /,'');
{const rt=renderTop;renderTop=function(){rt.apply(this,arguments);const el=document.getElementById('topbar');if(!el||el.querySelector('.phase'))return;const l=el.querySelector('.tb-l');if(!l)return;
  const b=l.querySelector('b');if(b)b.textContent=PHASE==='prod'?'Prod':'Exploratoire';
  l.insertAdjacentHTML('afterend',`<div class="seg phase" role="group" aria-label="Phase du prototype">${PHASES.map(([k,t,d])=>`<a href="${phaseHref(k)}" data-phase="${k}" ${PHASE===k?'aria-current="page"':''} title="${d}">${t}</a>`).join('')}</div>`);};}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-phase]');if(!a)return;if(a.dataset.phase===PHASE){e.preventDefault();return;}a.href=phaseHref(a.dataset.phase);},true);

/* ======================= PROD : l'application telle qu'elle est proposée aux clients aujourd'hui (arborescence « Avant »), sans les ajouts exploratoires ======================= */
document.body.classList.add('is-prod');
/* aucune fonction à l'essai, offre Pro seule, pas d'assistant ni de capteurs */
LABS.forEach(l=>{S.labs[l[0]]=false;});S.offer=1;S.role='directeur';S.layout='app';document.body.dataset.layout='app';
/* menus de l'app actuelle */
NAV.splice(0,NAV.length,
  {sec:'Activité'},
  {h:'dashboard',l:'Tableau de bord',i:'grid'},
  {h:'bateaux',l:'Bateaux',i:'boat'},
  {h:'clients',l:'Clients',i:'users'},
  {h:'messages',l:'Messages',i:'msg',cnt:()=>S.convs.filter(c=>c.unread).length},
  {h:'fleet',l:'Fleet',i:'key',cnt:()=>1},
  {h:'notifications',l:'Notifications',i:'bell',cnt:()=>2},
  {sec:'Stock'},
  {h:'stock',l:'Déclaration…',i:'clip'},
  {h:'historique',l:'Historique',i:'hist'},
  {h:'partage',l:'Stock partagé',i:'share'},
  {sec:'Compte'},
  {h:'services',l:'Services',i:'euro'},
  {h:'parametres',l:'Paramètres',i:'gear'});
const PROD_OK=['dashboard','bateaux','clients','messages','fleet','notifications','stock','historique','partage','services','parametres'];
{const rn=renderNav;renderNav=function(){rn.apply(this,arguments);const n=document.getElementById('nav');if(!n)return;
  n.querySelectorAll('[data-guide]').forEach(a=>{const p=a.previousElementSibling;if(p&&p.classList.contains('nav-sec'))p.remove();a.remove();});
  n.querySelectorAll('.nw').forEach(x=>x.remove());};}
/* pas de guides ni de nouveautés */
tourBoot=function(){};showNewsCard=function(){};
/* un seul tableau de bord pour tous : ventes, stock, inspections, clientèle, connectivité */
vDashboard=function(){const B=S.boats,stock=B.filter(b=>b.status==='Mise en service'),insp=Object.entries(INSP).flatMap(([id,L])=>L.map(x=>({...x,b:boat(id)}))),late=insp.filter(x=>x.st==='late'),
  owners=[...new Set(B.map(b=>(b.owner||'').toLowerCase()).filter(Boolean))],on=Object.keys(V).filter(online),off=offline();
  const row=(a,b)=>`<div class="metric"><span>${a}</span><span class="v">${b}</span></div>`;
  return `<div class="top"><div class="h1">Tableau de bord</div></div>
  <div class="wrap"><div class="grid g2">
    ${card('Mes ventes','À l’heure actuelle',barChart({items:[{l:'Livraison',v:1},{l:'Transféré',v:3},{l:'Reprises',v:6}].map(i=>({...i,show:true,tip:i.l})),max:6,ticks:[0,2,4,6],fmt:v=>`${v}`,label:'Mes ventes',h:200}))}
    ${card('Stock','Bateaux de la concession',row('Bateaux en mise en service',stock.length)+row('Bateaux vendus',B.filter(b=>b.status==='Vendu').length)+row('Déclaration du mois','À faire'))}
    ${card('Inspections','À faire sur les bateaux vendus',insp.map(x=>row(`${esc(x.b.name)} · ${esc(x.t)}`,`${x.st==='late'?'En retard · ':''}${x.due}`)).join(''),late.length?['En retard',late.length]:null)}
    ${card('Clientèle','Propriétaires rattachés',row('Clients',owners.length)+row('Bateaux suivis',B.length))}
    ${card('Connectivité','Boîtiers des bateaux',row('En ligne',on.length)+row('Hors ligne',off.length))}
  </div></div>`;};
/* écrans qui n'existent pas dans l'app actuelle : retour au tableau de bord */
{const r0=render;render=function(){const r=route();if(!PROD_OK.includes(r)){history.replaceState(null,'','#dashboard');}return r0.apply(this,arguments);};}

/* PROD : retirer les ajouts dans les écrans existants */
regLeft=function(){return [];};
vNotifs=function(){return vEmpty('Notifications');};
{const r1=render;render=function(){r1.apply(this,arguments);const r=route();
  if(r==='messages'){const t=document.getElementById('reply');if(t&&!(S.mdraft&&S.mdraft.c===S.conv)){t.value='';t.rows=1;}}
  document.querySelectorAll('#view .gpsoff,#view .nw').forEach(x=>x.remove());};}

/* PROD : pas de capteurs, de guides, d'appel depuis l'alerte ni de proposition commerciale */
contactActs=function(){return '';};
{const r2=render;render=function(){r2.apply(this,arguments);
  document.querySelectorAll('#view a[href="#capteurs"].btn,#view button[data-capboat],#view [data-propose],#view [data-gsend],#view .b-ret,#view .gst').forEach(x=>x.remove());
  document.querySelectorAll('#view a.sc-name[href="#capteurs"]').forEach(a=>a.removeAttribute('href'));};}

contactsCard=function(){return '';};

/* ======================= PROD : page Bateaux à l'identique de l'app actuelle (liste, fiche, capteurs) ======================= */
I.cal='<path d="M8 2V6M16 2V6M3 10H21M5 4H19C20.1046 4 21 4.89543 21 6V20C21 21.1046 20.1046 22 19 22H5C3.89543 22 3 21.1046 3 20V6C3 4.89543 3.89543 4 5 4Z"/>';
I.locate='<path d="M2 12H5M19 12H22M12 2V5M12 19V22M19 12C19 15.866 15.866 19 12 19C8.13401 19 5 15.866 5 12C5 8.13401 8.13401 5 12 5C15.866 5 19 8.13401 19 12ZM15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z"/>';
I.chevup='<path d="M18 15L12 9L6 15"/>';I.chevdown='<path d="M6 9L12 15L18 9"/>';
S.pb={sel:null,view:'fiche',drawer:false,picks:[],tmp:[],q:'',hd:true,open:{loc:true,hist:false,docs:false},loc:{}};
S.pp=S.pp||{};S.pp.per='7j';
const PB_EXTRA=[{id:'x1',name:'test plope',owner:'',status:'Vendu',brand:'M'},{id:'x2',name:'Device No device (No boat)',owner:'Ronan Leroy',status:'Vendu',brand:'M'}];
const pbBoats=()=>{const L=S.boats.filter(b=>/^b\d+$/.test(b.id));const i=L.findIndex(b=>b.id==='b7');return [...L.slice(0,i<0?L.length:i),...PB_EXTRA,...(i<0?[]:L.slice(i))];};
const pbBoat=id=>pbBoats().find(b=>b.id===id);
const PB_N={b2:2,b6:1};const pbNotifs=b=>S.boats.includes(b)&&PB_N[b.id]?boatNotifs(b).filter(n=>n.lvl!=='info').slice(0,PB_N[b.id]):[];
const pbChip=s=>`<span class="pb-st ${s==='Vendu'?'is-sold':'is-mes'}">${esc(s)}</span>`;
const pbLogo=b=>`<span class="pb-logo" aria-hidden="true">${esc((b.brand||b.name[0]||'?').toUpperCase())}</span>`;
function pbList(){const q=S.pb.q.trim().toLowerCase(),L=pbBoats().filter(b=>!q||(b.name+' '+(b.owner||'')).toLowerCase().includes(q));
  return L.length?L.map(b=>{const n=pbNotifs(b).length,on=S.pb.sel===b.id;
    return `<button class="pb-it ${on?'on':''}" data-pbsel="${b.id}" aria-pressed="${on}">${pbLogo(b)}<span class="pb-it-t"><b>${esc(b.name)}</b>${b.owner?`<span>${esc(b.owner)}</span>`:''}</span>${n?`<span class="pb-cnt" aria-label="${n} notification${n>1?'s':''}">${n}</span>`:''}${pbChip(b.status)}</button>`;}).join('')
    :`<div class="pb-none">Aucun bateau ne correspond à « ${esc(S.pb.q)} ».</div>`;}
/* --- fiche --- */
const pbSec=(k,t,body,extra='')=>{const o=S.pb.open[k];return `<section class="pb-c"><button class="pb-ch" data-pbopen="${k}" aria-expanded="${o}"><h3>${t}</h3>${extra}${ic(o?'chevup':'chevdown',22)}</button>${o?`<div class="pb-cb">${body}</div>`:''}</section>`;};
function pbPos(id){const g=V[id]?gps(id):{k:'none'};if(g.k==='port'||g.k==='sea')return {lat:g.lat,lon:g.lon,when:g.time};const s=seedOf(id+'|pos');return {lat:47.245+(s%9)*0.004,lon:-1.49+(s%7)*0.006,when:`il y a ${20+s%30} jours`};}
function pbFiche(b){const v=V[b.id],N=pbNotifs(b),P=pbPos(b.id);
  const val=(k,u,d=1)=>v&&v[k]!=null?`${nf(v[k],d)} ${u}`:'—';
  const tiles=[['cog','Heures moteur',v&&v.eh!=null?[`${nf(v.eh)} h`]:[]],['zap','Batteries moteur',[val('battM','V'),v&&v.battM2!=null?val('battM2','V'):val('battM','V')]],['zap','Batterie<br>de service',[val('battS','V')]]];tiles.forEach(t=>{if(!t[2].length||t[2].every(x=>x==='—'))t[2]=['—','Pas de donnée'];});
  const left=pbSec('loc','Localisation',`<div class="pb-map" id="pbmap" role="region" aria-label="Carte : dernière position du bateau"></div><div class="pb-mapf"><span>Dernière mise à jour : ${esc(P.when)}</span><button class="btn btn-out btn-icon pb-loc" data-pblocate title="Centrer sur le bateau" aria-label="Centrer sur le bateau">${ic('locate',22)}</button></div>`)
    +`<section class="pb-c"><div class="pb-ch"><h3>Équipement</h3><button class="btn btn-out pb-btn" data-pbtoast="Diagnostic lancé sur l’unité principale (démo)">Diagnostics</button></div><div class="pb-cb"><div class="pb-field"><span>Unité principale</span><b>${b.id==='x1'||b.id==='x2'?'—':'3426100474'}</b><button class="btn btn-ghost btn-icon" data-pbtoast="Modifier l’unité principale (démo)" title="Modifier" aria-label="Modifier l’unité principale">${ic('edit',20)}</button></div></div></section>`
    +`<section class="pb-c"><div class="pb-ch"><h3>Capteurs</h3><button class="pb-link" data-pbcap>Ouvrir Insights</button></div><div class="pb-cb"><div class="pb-tiles">${tiles.map(([i,t,L])=>`<div class="pb-tile">${ic(i,24)}<span>${t}</span>${L.map(x=>`<b>${esc(x)}</b>`).join('')}</div>`).join('')}</div></div></section>`
    +`<section class="pb-c"><div class="pb-ch"><h3>Gestion locative</h3><span class="toggle" role="switch" tabindex="0" data-pbloc aria-checked="${!!S.pb.loc[b.id]}" aria-label="Gestion locative"></span></div><div class="pb-cb"><p class="pb-p">${S.pb.loc[b.id]?'Ce bateau est géré depuis Fleet.':'Activez la gestion locative pour gérer ce bateau depuis Fleet.'}</p></div></section>`;
  const right=`<section class="pb-c"><div class="pb-ch"><h3>Notifications</h3></div><div class="pb-cb">${N.length?`<ul class="pb-nl">${N.slice(0,3).map(n=>`<li class="l-${n.lvl}"><b>${esc(n.t)}${n.val?` <span>(${esc(n.val)})</span>`:''}</b><span>${esc(n.ago)}</span></li>`).join('')}</ul>`:'<div class="pb-empty">(Aucune)</div>'}<a class="btn btn-out pb-more" href="#notifications">Voir plus</a></div></section>`
    +pbSec('hist','Historique',`<ul class="pb-hl"><li><b>Contrôle après 1ère saison</b><span>12/09/2026 · Atelier Seanapps</span></li><li><b>Mise à l’eau</b><span>04/05/2026</span></li><li><b>Livraison au client</b><span>12/04/2026</span></li></ul>`)
    +pbSec('docs','Documents',`<ul class="pb-hl"><li><b>Bon de livraison</b><span>12/04/2026</span></li><li><b>Certificat de garantie</b><span>12/04/2026</span></li></ul>`);
  return `<div class="pb-g"><div class="pb-col">${left}</div><div class="pb-col">${right}</div></div>`;}
/* --- capteurs --- */
const PB_FAM=[['Énergie',['batteries']],['Sécurité',['securite']],['Système',['boitier','navigation']],['Moteur',['moteur']],['Réservoirs',['reservoirs']],['Environnement',['meteo','confort']]];
const pbSensors=id=>{const v=V[id];return v?DEV.filter(d=>v[d.k]!==undefined):DEV.filter(d=>!d.virt);};
function pbCap(b){const P=S.pb.picks.map(k=>DEV.find(d=>d.k===k)).filter(Boolean),v=V[b.id];
  const head=`<div class="pb-caph"><button class="btn btn-ghost btn-icon" data-pbback title="Retour à la fiche" aria-label="Retour à la fiche">${ic('back',24)}</button><h2>Insights</h2>${P.length?`<button class="btn btn-out pb-btn pb-per" data-pbtoast="Choix de la période (démo)">${ic('cal',22)} La semaine dernière</button>`:''}</div>`;
  if(!P.length)return head+`<div class="pb-void">${'<span class="pb-void-i">'+ic('cog',40)+'</span>'}<b>Sélectionner un capteur</b><span>Aucun capteur sélectionné</span></div>`;
  return head+`<div class="pb-capbar"><div class="pb-pk">${P.map(d=>`<span class="pb-pkc">${esc(d.n)}</span>`).join('')}</div><button class="btn btn-pri pb-btn" data-pbdrawer>Ajouter des capteurs</button></div>`
    +P.map(d=>`<section class="pb-c pb-sc"><h3>${esc(d.raw&&d.raw[0]?d.raw[0]+' - '+d.n:d.n)}</h3>${v&&v[d.k]!==undefined?`<div class="pb-chart">${lc5(b.id,d.k)}</div>`:'<div class="pb-nodata">Aucune donnée disponible sur la période sélectionnée</div>'}</section>`).join('');}
function pbDrawer(b){const L=pbSensors(b.id),T=new Set(S.pb.tmp);
  const G=PB_FAM.map(([t,fs])=>[t,L.filter(d=>fs.includes(d.fam))]).filter(g=>g[1].length);
  return `<div class="pb-dim" data-pbclose></div><aside class="pb-dr" role="dialog" aria-modal="true" aria-label="Afficher les capteurs"><div class="pb-drh"><h2>Afficher les capteurs</h2><button class="btn btn-ghost btn-icon" data-pbclose title="Fermer" aria-label="Fermer">${ic('x',28)}</button></div>
    <div class="pb-drb">${G.map(([t,ds])=>`<fieldset><legend>${t}</legend>${ds.map(d=>`<label class="pb-ck"><input type="checkbox" data-pbck="${d.k}" ${T.has(d.k)?'checked':''}><span>${esc(d.n)}</span></label>`).join('')}</fieldset>`).join('')}</div>
    <div class="pb-drf"><button class="btn btn-pri pb-show" data-pbshow>Afficher</button></div></aside>`;}
/* --- page --- */
vBateaux=function(){const b=S.pb.sel?pbBoat(S.pb.sel):null;
  const list=`<div class="pb-l"><div class="pb-lh"><div class="pb-lt"><button class="btn btn-ghost btn-icon" data-pbdesel title="Retour" aria-label="Retour">${ic('back',20)}</button><h1>Mes bateaux</h1></div>
      <div class="pb-sr"><label class="pb-in">${ic('search',22)}<input id="pbq" type="search" placeholder="Rechercher" value="${esc(S.pb.q)}" aria-label="Rechercher un bateau" autocomplete="off"><button class="btn btn-ghost btn-icon" data-pbtoast="Filtres (démo)" title="Filtrer" aria-label="Filtrer">${ic('filter',22)}</button></label><button class="btn btn-pri btn-icon pb-add" data-pbtoast="Ajouter un bateau (démo)" title="Ajouter un bateau" aria-label="Ajouter un bateau">${ic('boat',22)}</button></div></div>
    <div class="pb-li" id="pbl">${pbList()}</div>
    <div class="pb-pg"><button class="btn btn-ghost btn-icon" disabled aria-label="Page précédente">${ic('back',18)}</button><span class="pb-pn" aria-current="page">1</span><button class="btn btn-ghost btn-icon" disabled aria-label="Page suivante">${ic('chev',18)}</button></div></div>`;
  if(!b)return `<div class="pb">${list}<div class="pb-r pb-r0"><div class="pb-void"><span class="pb-void-i">${ic('boat',40)}</span><b>Choisissez un bateau à afficher</b><span>Aucun élément sélectionné</span></div></div></div>`;
  const hd=`<header class="pb-hd"><div class="pb-hdt">${pbLogo(b)}<h2>${esc(b.name)}</h2>${pbChip(b.status)}<button class="btn btn-ghost btn-icon" data-pbhd aria-expanded="${S.pb.hd}" title="${S.pb.hd?'Replier':'Déplier'}" aria-label="${S.pb.hd?'Replier':'Déplier'} l’en-tête">${ic(S.pb.hd?'chevup':'chevdown',22)}</button></div>
    ${S.pb.hd?`<div class="pb-hdb"><div><span>HIN : ${esc(b.hin||'')}</span><span>N° commande : ${esc(b.order||'')}</span></div><button class="pb-link" data-pbtoast="Transférer le bateau à une autre concession (démo)">Transférer</button></div>`:''}</header>`;
  const ft=`<footer class="pb-ft"><div class="pb-own">${ic('user',22)}<span>${esc(b.owner||'Aucun propriétaire')}</span>${b.owner?`<a class="btn btn-pri btn-icon" href="#messages" title="Écrire à ${esc(b.owner)}" aria-label="Écrire à ${esc(b.owner)}">${ic('mail',22)}</a><button class="btn btn-pri btn-icon" data-pbtoast="Appel de ${esc(b.owner)} (démo)" title="Appeler" aria-label="Appeler ${esc(b.owner)}">${ic('phone',22)}</button><button class="btn btn-out btn-icon pb-x" data-pbtoast="Retirer le propriétaire (démo)" title="Retirer le propriétaire" aria-label="Retirer le propriétaire">${ic('x',22)}</button>`:''}</div>
    ${b.status==='Mise en service'?`<button class="btn btn-pri pb-main" data-pbtoast="Mise en service : préparation lancée (démo)">Préparer la mise en service</button>`:''}</footer>`;
  return `<div class="pb">${list}<div class="pb-r">${hd}<div class="pb-body" id="pbbody">${S.pb.view==='cap'?pbCap(b):pbFiche(b)}</div>${ft}</div>${S.pb.view==='cap'&&S.pb.drawer?pbDrawer(b):''}</div>`;};
/* carte de localisation (Leaflet, plan de secours sinon) */
let PBM=null;
function pbMount(){if(PBM){try{PBM.remove()}catch(_){}PBM=null;}const el=document.getElementById('pbmap');if(!el)return;const P=pbPos(S.pb.sel);
  const fb=()=>{if(document.body.contains(el))el.innerHTML=miniMap(S.pb.sel)||'';};
  if(loadLeaf.failed)return fb();
  loadLeaf().then(()=>{if(!document.body.contains(el)||!window.L)return fb();PBM=L.map(el,{zoomControl:true,attributionControl:true}).setView([P.lat,P.lon],12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap'}).addTo(PBM);
    L.circleMarker([P.lat,P.lon],{radius:7,color:'#fff',weight:2,fillColor:'#2563eb',fillOpacity:1}).addTo(PBM);}).catch(()=>{loadLeaf.failed=true;fb();});}
{const rb=render;render=function(){rb.apply(this,arguments);if(route()==='bateaux'){pbMount();const d=document.querySelector('.pb-dr');if(d){const f=d.querySelector('input,button');}}};}
document.addEventListener('click',e=>{if(route()!=='bateaux'||!e.target.closest)return;const t=e.target,c=s=>t.closest(s);let x;
  if(x=c('[data-pbsel]')){S.pb.sel=x.dataset.pbsel;S.pb.view='fiche';S.pb.drawer=false;S.pb.picks=[];render();return;}
  if(c('[data-pbdesel]')){S.pb.sel=null;render();return;}
  if(x=c('[data-pbopen]')){const k=x.dataset.pbopen;S.pb.open[k]=!S.pb.open[k];render();return;}
  if(c('[data-pbhd]')){S.pb.hd=!S.pb.hd;render();return;}
  if(c('[data-pbcap]')){S.pb.view='cap';S.pb.tmp=[...S.pb.picks];S.pb.drawer=!S.pb.picks.length;render();return;}
  if(c('[data-pbback]')){S.pb.view='fiche';S.pb.drawer=false;render();return;}
  if(c('[data-pbdrawer]')){S.pb.tmp=[...S.pb.picks];S.pb.drawer=true;render();return;}
  if(c('[data-pbclose]')){S.pb.drawer=false;render();return;}
  if(x=c('[data-pbck]')){const k=x.dataset.pbck;S.pb.tmp=x.checked?[...new Set([...S.pb.tmp,k])]:S.pb.tmp.filter(z=>z!==k);return;}
  if(c('[data-pbshow]')){S.pb.picks=[...S.pb.tmp];S.pb.drawer=false;render();return;}
  if(c('[data-pbloc]')){S.pb.loc[S.pb.sel]=!S.pb.loc[S.pb.sel];render();return;}
  if(c('[data-pblocate]')){const P=pbPos(S.pb.sel);if(PBM)PBM.setView([P.lat,P.lon],13);return;}
  if(x=c('[data-pbtoast]')){toast(x.dataset.pbtoast);return;}
},true);
document.addEventListener('keydown',e=>{if(route()!=='bateaux')return;if(e.key==='Escape'&&S.pb.drawer){S.pb.drawer=false;render();}
  const s=e.target.closest&&e.target.closest('[data-pbloc]');if(s&&(e.key===' '||e.key==='Enter')){e.preventDefault();s.click();}},true);
document.addEventListener('input',e=>{if(e.target.id!=='pbq')return;S.pb.q=e.target.value;const l=document.getElementById('pbl');if(l)l.innerHTML=pbList();},true);
/* menus comme dans l'app actuelle */
{const n=NAV.find(x=>x.h==='stock');if(n){n.l='Déclaration stock';delete n.cnt;}const f=NAV.find(x=>x.h==='fleet');if(f)f.cnt=()=>14;const no=NAV.find(x=>x.h==='notifications');if(no)no.cnt=()=>25;}

/* ======================= PROD : Messages à l'identique de l'app actuelle ======================= */
I.msgplus='<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M8 12H16M12 8V16"/>';
I.msglines='<path d="M7 8H17M7 12H17M7 16H13M4 4H20C20.5304 4 21 4.4696 21 5V16C21 16.5304 20.5304 17 20 17H9L4 21V5C4 4.4696 4.4696 4 5 4Z"/>';
{const C=id=>S.convs.find(c=>c.id===id)||{};const jean=C('c1'),jane=C('c2'),ronan=C('c3'),kil=C('c6');
  S.convs=[
    {id:'p1',name:'',boat:'Mate (Simulation 22)',bid:'b7',last:'',date:'',msgs:[]},
    {id:'p2',name:'Jane Doe',boat:'Virtual Customer Test Boat',bid:'b5',last:'',date:'',msgs:[]},
    {id:'p3',name:'lyy.henry',boat:'Blue Horizon',last:'',date:'',msgs:[]},
    {id:'p4',name:'Edouard Gatouillat',boat:'Princess 1',bid:'b6',last:'',date:'',msgs:[]},
    {id:'p5',name:'',boat:'Mate (Simulation 49)',last:'Test',date:'26 août',msgs:[{me:false,t:'Test',h:'26 août 10:02'}]},
    {id:'p6',name:'',boat:'Mate (Simulation 51)',last:'Test message hello',date:'16 juil.',msgs:[{me:false,t:'Test message hello',h:'16 juil. 14:31'}]},
    {...jean,id:'c1',unread:false,date:'17 juil.',last:jean.last||''},
    {...jane,id:'c2',boat:'Test Boat'},{...ronan,id:'c3'},{...kil,id:'c6'}].filter(c=>c.boat);}
S.pmOpen=false;
{const vm=vMessages;vMessages=function(){const t=document.createElement('div');t.innerHTML=vm();const right=t.querySelector('.mright'),nw=t.querySelector('.mnew');
  const q=(S.msq||'').trim().toLowerCase(),L=S.convs.filter(x=>!q||((x.name||'')+' '+x.boat+' '+(x.last||'')).toLowerCase().includes(q));
  const item=x=>`<button class="mg-it ${S.pmOpen&&x.id===S.conv?'on':''}" data-conv="${x.id}" aria-pressed="${S.pmOpen&&x.id===S.conv}"><span class="mg-h"><b>${esc(x.name||'-')}</b>${x.date?`<span>${esc(x.date)}</span>`:''}</span><span class="mg-b">${esc(x.boat)}</span><span class="mg-l">${x.last?esc(x.last):'(Aucun message)'}</span></button>`;
  return `<div class="mg"><div class="mg-l0"><div class="mg-sr"><label class="pb-in">${ic('search',22)}<input id="msq" type="search" placeholder="Rechercher" value="${esc(S.msq||'')}" aria-label="Rechercher une conversation" autocomplete="off"></label><button class="btn btn-pri btn-icon pb-add" data-mnew title="Nouvelle conversation" aria-label="Nouvelle conversation">${ic('msgplus',24)}</button></div>
    ${nw?nw.outerHTML:''}<div class="mg-li" id="pmlist">${L.map(item).join('')||'<div class="pb-none">Aucune conversation ne correspond.</div>'}</div></div>
    ${S.pmOpen&&right?`<div class="mg-r msgs msgs2">${right.outerHTML}</div>`:`<div class="pb-void mg-void"><span class="pb-void-i">${ic('msglines',40)}</span><b>Choisissez une conversation à afficher</b><span>Aucune conversation sélectionnée</span></div>`}</div>`;};}
document.addEventListener('click',e=>{if(route()!=='messages'||!e.target.closest)return;if(e.target.closest('[data-conv]'))S.pmOpen=true;if(e.target.closest('[data-mcreate]'))S.pmOpen=true;},true);
{const n=NAV.find(x=>x.h==='messages');if(n)delete n.cnt;}

S.convs.forEach(c=>(c.msgs||[]).forEach(m=>{delete m.rt;}));

/* ======================= PROD : parcours Capteurs étape 1 (À traiter, capteurs par famille, courbe avec seuil et zoom, croiser deux capteurs) ======================= */
/* capteurs de l'app rangés par famille ; on réutilise les données et les courbes de l'exploratoire (XS, xval, panelSVG, overlaySVG, zoom) */
const CZ_FAM=[['Système',['sig','hubB','sat']],['Énergie',['batt','battM','quai','sol']],['Sécurité',['porte','mvt','cale','fumee']],['Environnement',['hum','temp','pres']],['Usage',['eh','carb','eau','noires']]];
const CZ_VK={batt:'battS',battM:'battM',quai:'quai',sol:'sol',porte:'porte',mvt:'mvt',cale:'cale',fumee:'fumee',hum:'hum',temp:'tc',pres:'pres',eh:'eh',carb:'carb',eau:'eau',noires:'noires',sig:'gsm',hubB:'hubB',sat:'sat'};
const CZ_IC={sig:'wifi',hubB:'batmed',sat:'compass',batt:'batfull',battM:'batfull',quai:'plug',sol:'sun',porte:'doorc',mvt:'person',cale:'waves',fumee:'flame',hum:'droplet',temp:'thermo',pres:'gauge',eh:'cog',carb:'fuel',eau:'droplet',noires:'droplet'};
/* seuils d'alerte : ceux réglés pour chaque bateau (sget/STH), sinon valeur par défaut ; « À surveiller » = proche du seuil */
const CZ_TH={batt:{d:'<',s:'battS',w:.3},battM:{d:'<',s:'battM',w:.2},carb:{d:'<',s:'carb',w:10},eau:{d:'<',s:'eau',w:10},noires:{d:'>',s:'noires',w:15},hum:{d:'>',s:'hum',w:7},pres:{d:'<',s:'pres',w:0},sig:{d:'<',al:2,w:0},hubB:{d:'<',al:20,w:20},quai:{d:'<',al:null,wa:50}};
const czAl=(id,k)=>{const T=CZ_TH[k];if(!T)return null;return T.s?sget(id,T.s).thr:T.al;};
const czWa=(id,k)=>{const T=CZ_TH[k];if(!T)return null;const a=czAl(id,k);return a==null?T.wa:(T.d==='<'?a+T.w:a-T.w);};
/* cas prévus : boîtier hors ligne (b4, plus rien depuis 2 h), capteur arrêté le 2 nov. (b3, satellites), capteur sans historique (b3, panneaux solaires) */
const CZ_CUT={b4:Date.UTC(2026,10,2,10)/36e5},CZ_KCUT={'b3|sat':Date.UTC(2026,10,2,10)/36e5},CZ_HAS={b3:['sol']};
{const xv=xval;xval=function(id,k,t){const c=CZ_KCUT[id+'|'+k]!=null?CZ_KCUT[id+'|'+k]:CZ_CUT[id];if(c!=null&&Math.round(t)>c)return null;return xv(id,k,t);};}
const czOff=id=>!!V[id]&&!online(id);
const czT=id=>CZ_CUT[id]!=null?CZ_CUT[id]:nowOf(id);
const czHas=(id,k)=>!!V[id]&&!(S.czDel&&S.czDel[id+'|'+k])&&(V[id][CZ_VK[k]]!==undefined||(CZ_HAS[id]||[]).includes(k));
const czLast=(id,k)=>{const v=xval(id,k,czT(id));return v==null||isNaN(v)?null:v;};
function czState(id,k,v){if(v==null)return 'nd';const c=XS[k];
  if(k==='cale'||k==='fumee')return v>=.5?'al':'ok';if(c.bin)return 'ok';
  const T=CZ_TH[k];if(!T)return 'ok';const a=czAl(id,k),w=czWa(id,k),lt=T.d==='<';
  if(a!=null&&(lt?v<a:v>a))return 'al';if(w!=null&&(lt?v<w:v>w))return 'wa';return 'ok';}
const CZ_ST={al:['Alerte','alert'],wa:['À surveiller','alert'],ok:['OK','check'],nd:['Pas de donnée','minus'],off:['Hors ligne','wifioff']},CZ_R={al:0,wa:1,ok:2,nd:3};
const czBadge=st=>`<span class="cz-bd is-${st}">${ic(CZ_ST[st][1],16)}${CZ_ST[st][0]}</span>`;
const czVal=(k,v)=>v==null?'—':(['quai','cale','fumee'].includes(k)?czWord(k,v):fv(k,v));
const czFamOf=k=>(CZ_FAM.find(f=>f[1].includes(k))||[''])[0];
/* depuis quand le capteur est hors seuil */
function czSince(id,k){const t0=czT(id),st=czState(id,k,czLast(id,k));let t=t0;for(let i=0;i<24*40;i++){const v=xval(id,k,t-1),s=czState(id,k,v==null?null:v);if(CZ_R[s]>CZ_R[st])break;t--;}return t;}
function czWhen(t){const d=dOf(t),n=dOf(HNOW),h=d.getUTCHours(),dd=Math.round((Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate())-Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()))/864e5);
  return dd<=0?(h<12?`ce matin ${h} h`:`aujourd’hui ${h} h`):dd===1?`hier ${h} h`:`le ${WD[d.getUTCDay()]} ${d.getUTCDate()} ${MO[d.getUTCMonth()]} ${h} h`;}
const czAt=t=>{const d=dOf(t);return `${d.getUTCDate()} ${MO[d.getUTCMonth()]} à ${d.getUTCHours()} h`;};
/* tous les capteurs hors seuil du parc */
function czAlerts(){const out=[];S.boats.filter(b=>/^b\d+$/.test(b.id)&&V[b.id]).forEach(b=>CZ_FAM.forEach(([,ks])=>ks.filter(k=>czHas(b.id,k)).forEach(k=>{const v=czLast(b.id,k),st=czState(b.id,k,v);if(st==='al'||st==='wa')out.push({b,k,v,st,t0:czSince(b.id,k)});})));
  return out.sort((p,q)=>CZ_R[p.st]-CZ_R[q.st]||p.t0-q.t0);}
S.cz={f:'all',fam:null,keys:[],scroll:false,all:false};

/* ---------- Tableau de bord : à l'identique de l'app actuelle, avec « À traiter » en haut ---------- */
const pdHead=(t,sub,tot)=>`<div class="pd-ch"><div><h3>${t}</h3>${sub?`<span>${sub}</span>`:''}</div>${tot?`<div class="pd-tot"><span>Total</span><b>${tot}</b></div>`:''}</div>`;
const pdBars=(items,max,h,lab)=>`<div class="pd-plot" style="height:${h}px" role="img" aria-label="${esc(lab)} : ${items.map(i=>i.l+' '+i.v).join(', ')}">${items.map(i=>`<div class="pd-col" tabindex="0" data-pdtip="${esc(i.tip||i.l)}" data-pdv="${esc(String(i.v))}" data-pdc="${i.c}" aria-label="${esc(i.tip||i.l)} : ${i.v}"><i style="height:${i.v?Math.max(4,i.v/max*100):0}%;background:${i.c}${i.thin?';max-width:'+i.thin:''}"></i></div>`).join('')}</div><div class="pd-xl" aria-hidden="true">${items.map(i=>`<span>${i.l}</span>`).join('')}</div>`;
function pdTraiter(){const A=czAlerts(),n={all:A.length,al:A.filter(a=>a.st==='al').length,wa:A.filter(a=>a.st==='wa').length},L=S.cz.f==='all'?A:A.filter(a=>a.st===S.cz.f);
  const fl=[['all','Tous'],['al','Alerte'],['wa','À surveiller']];
  return `<section class="pd-c pd-tt" aria-labelledby="pdtt"><div class="pd-ch"><div class="pd-ih">${A.length?`<span class="pd-cnt">${A.length}</span>`:''}<div><h3 id="pdtt">À traiter</h3><span>Capteurs hors seuil, à l’heure actuelle</span></div></div>
    <div class="pd-sa">${L.length>3?`<button class="pb-link pd-more" data-czall aria-expanded="${S.cz.all}">${S.cz.all?'Voir moins':(L.length-3===1?'Voir 1 autre':'Voir les '+(L.length-3)+' autres')}</button>`:''}${A.length?`<div class="seg pd-f" role="group" aria-label="Filtrer par état">${fl.map(([k,l])=>`<button data-czf="${k}" aria-pressed="${S.cz.f===k}">${l} <span class="pd-n">${n[k]}</span></button>`).join('')}</div>`:''}</div></div>
    <div class="pd-cb">${!A.length?`<p class="pd-none">${ic('check',20)} Aucun capteur à regarder</p>`:!L.length?`<p class="pd-none">Aucun capteur dans cet état</p>`:
    `<ul class="pd-al">${(S.cz.all?L:L.slice(0,3)).map(a=>czNote(a.b,a,{form:'row'})).join('')}</ul>`}</div></section>`;}
vDashboard=function(){
  const LB='#93c5fd',DK='#1e293b',MD='#3b82f6';
  const ventes=`<section class="pd-c">${pdHead('Mes ventes','A l’heure actuelle',10)}<div class="pd-cb">${pdBars([{l:'Livraison',v:0,c:LB},{l:'Transféré',v:1,c:LB},{l:'Reprises',v:4,c:DK}],4,245,'Mes ventes')}<p class="pd-ft">4 bateaux vendus en 2026</p></div></section>`;
  const M=[['janv.',1,0],['févr.',1,0],['mars',1,0],['avr.',3,0],['mai',1,1],['juin',5,0],['juil.',1,0],['août',1,0],['sept.',1,0],['oct.',1,0],['nov.',1,1],['déc.',0,0]];
  const stocks=`<section class="pd-c">${pdHead('Etat des stocks','2026','81%')}<div class="pd-cb">${pdBars(M.map(([l,v,d])=>({l,v,c:d?MD:LB,tip:l+' · '+(d?'Bateaux déclarés':'Bateaux non déclarés')})),5,230,'État des stocks par mois')}
    <div class="pd-leg"><span><i style="background:${LB}"></i>Bateaux non déclarés</span><span><i style="background:${MD}"></i>Bateaux déclarés</span></div><p class="pd-ft">Ces chiffres présentent les statistiques des déclarations effectuées</p></div></section>`;
  const IN=[['Contrôle à 1 an','Test Boat','27/08/2026'],['Contrôle après 1ère saison','Mate (Simulation 22)','01/10/2026'],['Contrôle après 1ère saison','Princess 1','06/10/2026'],['Contrôle après 1ère saison','Mate (Simulation 49)','08/10/2026']];
  const insp=`<section class="pd-c"><div class="pd-ch"><div class="pd-ih"><span class="pd-cnt">${IN.length}</span><h3>Inspections à effectuer</h3></div></div><ul class="pd-in">${IN.map(([t,b,d])=>`<li><div><b>${t}</b> <span class="pd-todo">À faire</span><span>${esc(b)}</span><span>À faire avant le ${d}</span></div><button class="btn btn-ghost btn-icon" data-pdtoast="Ouvrir l’inspection (démo)" title="Faire l’inspection" aria-label="Faire l’inspection : ${esc(b)}">${ic('clip',24)}</button></li>`).join('')}</ul></section>`;
  const info=t=>`<button class="btn btn-ghost btn-icon pd-i" data-pdtoast="${t}" aria-label="En savoir plus">${ic('info',22)}</button>`;
  const retro=`<section class="pd-c"><div class="pd-ch"><div><h3>Bateaux disponibles au retrofit</h3><span>A l’heure actuelle</span></div>${info('Bateaux qui peuvent recevoir un boîtier')}</div><div class="pd-cb pd-dn">
    <svg viewBox="0 0 200 200" width="250" height="250" role="img" aria-label="4 bateaux disponibles au retrofit"><circle cx="100" cy="100" r="78" fill="none" stroke="${LB}" stroke-width="44"/><text x="100" y="104" text-anchor="middle" class="pd-dnv">4</text><text x="100" y="130" text-anchor="middle" class="pd-dnl">Disponible</text></svg>
    <div class="pd-leg pd-legv"><span><i style="background:${LB}"></i>Vendu</span><span><i style="background:${MD}"></i>Stock</span><span><i style="background:#1d4ed8"></i>Reprise</span></div></div></section>`;
  const conn=`<section class="pd-c">${pdHead('Ma connectivité','A l’heure actuelle',6)}<div class="pd-cb">${pdBars([{l:'Connectés',v:5,c:LB},{l:'Non activés',v:1,c:'var(--red)'},{l:'Expirés',v:0,c:LB}],8,150,'Ma connectivité')}<p class="pd-ft pd-ftb">16 % abonnements inactifs</p></div></section>`;
  const rate=(t,v,i)=>`<section class="pd-c pd-rate"><div class="pd-ch"><h3>${t}</h3>${info(i)}</div><b>${v}</b></section>`;
  return `<div class="pd"><div class="pd-top"><h1 class="pd-title">Tableau de bord</h1><button class="btn btn-out pd-filt" data-pdtoast="Filtres (démo)">Filtres ${ic('filter',24)}</button></div>
    <div class="pd-body">
    <section class="pd-sec"><div class="pd-sh"><h2>${ic('boat',26)} Mon activité</h2></div>${pdTraiter()}<div class="pd-g3">${ventes}${stocks}${insp}</div></section>
    <section class="pd-sec"><div class="pd-sh"><h2>${ic('wifi',26)} Connectivité</h2></div><div class="pd-g2">${retro}<div class="pd-st">${conn}<div class="pd-g2b">${rate('Taux d’activation','83 %','Bateaux livrés avec le boîtier activé')}${rate('Taux de renouvellement','100 %','Abonnements renouvelés à leur échéance')}</div></div></div></section>
    <section class="pd-sec"><div class="pd-sh"><h2>${ic('user',26)} Clientèle</h2></div><div class="pd-g2b">${rate('Clients rattachés',String(new Set(S.boats.map(b=>(b.owner||'').toLowerCase()).filter(Boolean)).size),'Propriétaires rattachés à vos bateaux')}${rate('Bateaux suivis',String(S.boats.length),'Bateaux de la concession')}</div></section>
    </div></div>`;};

/* ---------- Page capteurs du bateau : tous les capteurs, rangés par famille ---------- */
function czFams(id){return CZ_FAM.map(([n,ks],i)=>{const L=ks.filter(k=>czHas(id,k)).map(k=>{const v=czLast(id,k);return {k,v,st:czState(id,k,v)};}).sort((p,q)=>CZ_R[p.st]-CZ_R[q.st]);
  const al=L.filter(x=>x.st==='al').length,wa=L.filter(x=>x.st==='wa').length;return {n,i,L,al,wa,w:al?0:wa?1:2};}).filter(f=>f.L.length).sort((p,q)=>p.w-q.w||p.i-q.i);}
const CZH={};function czHist(id,k){const key=id+'|'+k;if(CZH[key]==null){let ok=false;for(let t=HSTART;t<=nowOf(id)&&!ok;t+=6)if(xval(id,k,t)!=null)ok=true;CZH[key]=ok;}return CZH[key];}
function czCap(b){const id=b.id;
  const head=`<div class="pb-caph"><button class="btn btn-ghost btn-icon" data-pbback title="Retour à la fiche" aria-label="Retour à la fiche">${ic('back',24)}</button><h2>Capteurs</h2></div>`;
  if(!V[id])return head+`<div class="pb-void"><span class="pb-void-i">${ic('wifioff',40)}</span><b>Pas de boîtier connecté</b><span>Ce bateau n’envoie pas encore de données</span></div>`;
  const off=czOff(id),F=czFams(id);
  return (S.pb.big?'':head)+(off?`<p class="cz-offb" role="status">${ic('wifioff',20)}<span><b>Boîtier hors ligne</b> · Dernière valeur reçue le ${czAt(czT(id))}</span></p>`:'')
    +F.map(f=>{const open=S.cz.fam===f.n&&S.cz.keys.length;
      return `<section class="pb-c cz-fam"><div class="pb-ch"><h3>${f.n}</h3>${infoFamBtn(CZ_FID[f.n])}<span class="cz-sum ${f.al?'is-al':f.wa?'is-wa':'is-ok'}">${f.al||f.wa?ic('alert',18)+[f.al?f.al+' en alerte':'',f.wa?f.wa+' à surveiller':''].filter(Boolean).join(' · '):ic('check',18)+'tout est normal'}</span></div>
        <div class="cz-rows">${f.L.map(x=>{const on=open&&S.cz.keys.includes(x.k);return `<div class="cz-rw"><button class="cz-row ${on?'on':''}" data-czk="${x.k}" data-czfam="${f.n}" aria-pressed="${!!on}" aria-expanded="${!!on}">${czMark(x.k,x.st,x.v)}<span class="cz-n">${esc(czLabel(id,x.k))}</span><span class="cz-v">${czVal(x.k,x.v)}</span>${czBadge(x.st)}<span class="cz-chev">${ic(on?'chevup':'chevdown',20)}</span></button>${czActs(id,x.k)}</div>`;}).join('')}</div>
        </section>`;}).join('');}
/* panneau courbe(s) sous la famille : reprend le zoom, le survol et les courbes superposées de l'exploratoire */
function czPanel(id){exNowFor(id);for(const k in XEX)delete XEX[k];S.ex.boat=id;S.ex.show=S.cz.keys.slice();if(czOff(id)&&S.cz.offPer!==id){S.ex.per='mois';S.ex.y=2026;S.ex.m=10;S.cz.offPer=id;}if(S.ex.per!=='mois')S.ex.per='7j';if(S.ex.show.length<2)S.ex.mode='cartes';
  const keys=S.ex.show,two=keys.length>1,cards=S.ex.mode==='cartes',ex0=document.getElementById('explorer'),wide=!!ex0&&ex0.clientWidth>=760;exMeasure(cards);
  keys.forEach(k=>{const a=czAl(id,k);XS[k].thr=a;XS[k].thrL=a!=null?`Seuil d’alerte ${fv(k,a)}`:'';});
  const [a,b]=exRange(),[z0,z1]=exWin(),zoomed=z0>a||z1<b,fam=CZ_FAM.find(f=>f[0]===S.cz.fam),many=fam&&fam[1].filter(k=>czHas(id,k)).length>1;
  const per=S.ex.per==='7j'?`Du ${lblD(XH0)} au ${lblD(XNOW)} ${MOL[dOf(XNOW).getUTCMonth()]}`:`Mois de ${MOL[S.ex.m]} ${S.ex.y}`;
  const bar=`<div class="cz-bar"><div class="seg" role="group" aria-label="Période"><button data-ex-per="7j" aria-pressed="${S.ex.per==='7j'}">7 jours</button><button data-ex-per="mois" aria-pressed="${S.ex.per==='mois'}">Mois</button></div>
    ${two?`<div class="seg" role="group" aria-label="Affichage"><button data-ex-mode="cartes" aria-pressed="${cards}">${ic('grid',18)} Séparés</button><button data-ex-mode="ensemble" aria-pressed="${!cards}">${ic('share',18)} Croiser</button></div>`:many?`<span class="cz-hint">${ic('share',18)} Touchez un autre capteur de la famille pour croiser les courbes</span>`:''}</div>
    <div class="cz-sub"><span>${per}${zoomed?` · zoom : ${lblT(z0)} → ${lblT(z1)}`:''}</span>${zoomed?`<button class="btn btn-out cz-reset" data-ex-z="reset">Voir toute la période</button>`:`<span>Glisser sur la courbe pour choisir une période · molette ou clic pour zoomer</span>`}</div>`;
  const ok=keys.filter(k=>czHist(id,k)&&stats(id,k,z0,z1));
  if(!cards&&ok.length>=2)return bar+`<section class="cz-card"><div class="cz-ch"><div><h4>${czJoin(ok.map(k=>esc(czLabel(id,k))))}</h4><span>Chaque courbe est ramenée entre son minimum et son maximum pour comparer leurs variations</span></div></div>${overlaySVG(id,ok,z0,z1,czH(true))}
      <div class="cz-leg">${ok.map(k=>`<span><i style="background:var(${XS[k].c})"></i>${esc(czLabel(id,k))}</span>`).join('')}</div></section>`;
  return bar+`<div class="cz-cards ${two&&cards&&wide?'cz-two':''}">${keys.map(k=>czCard(id,k,z0,z1,zoomed)).join('')}</div>`;}
function czCard(id,k,z0,z1,zoomed){const c=XS[k],h=`<h4>${esc(c.l)}</h4><span>${esc(c.sub)}${c.u&&!c.bin?', en '+esc(c.u):''}</span>`;
  if(!czHist(id,k))return `<section class="cz-card"><div class="cz-ch"><div>${h}</div></div><p class="cz-nod">${ic('info',20)} Pas encore de données pour ce capteur</p></section>`;
  const st=stats(id,k,z0,z1);
  if(!st)return `<section class="cz-card"><div class="cz-ch"><div>${h}</div><div class="cz-now"><small>Dernière valeur</small><b>—</b></div></div><p class="cz-nod">${ic('info',20)} Aucune donnée sur cette période${S.ex.per==='7j'?` <button class="pb-link" data-ex-per="mois">Voir le mois</button>`:''}</p></section>`;
  const off=czOff(id),now=!zoomed&&!off?xval(id,k,XNOW):null,lv=czLast(id,k);
  const top=now!=null?['Maintenant',fv(k,now)]:off&&!zoomed?['Dernière valeur',czVal(k,lv)]:['Moyenne',st.avg];
  return `<section class="cz-card"><div class="cz-ch"><div>${h}</div><div class="cz-now"><small>${top[0]}</small><b>${top[1]}</b></div></div>${panelSVG(id,k,z0,z1,czH(false))}
    <p class="cz-note">${c.bin?`Sur la période : « ${esc(c.bin[1].toLowerCase())} » ${st.avg}`:`Sur la période : min <b>${st.min}</b> · moyenne <b>${st.avg}</b> · max <b>${st.max}</b>`}</p>${off?`<p class="cz-note">${ic('wifioff',16)} Dernière valeur reçue le ${czAt(czT(id))}</p>`:''}</section>`;}
let CZ_INT=false;{const nt0=niceTicks;niceTicks=function(lo,hi){const r=nt0(lo,hi);if(CZ_INT&&r.ticks.length>1&&r.ticks[1]-r.ticks[0]<1&&hi-lo<=8){const a=Math.floor(lo),b=Math.ceil(hi),t=[];for(let v=a;v<=b;v++)t.push(v);return {ticks:t,lo:a,hi:b};}return r;};}
{const p0=panelSVG;panelSVG=function(id,k){CZ_INT=XS[k].d===0&&!XS[k].bin;try{return p0.apply(this,arguments);}finally{CZ_INT=false;}};}
{timeTicks=function(a,b){const span=b-a,steps=[1,2,3,6,12,24,48,72,96,120,168,336,720],mx=Math.max(3,Math.floor(XW/105)),st=steps.find(s=>span/s<=mx)||720,out=[];const base=st>=24?(S.ex.per==='mois'?exRange()[0]:Math.ceil(a/24)*24):0;for(let t=st>=24?base+Math.ceil((a-base)/st)*st:Math.ceil(a/st)*st;t<=b;t+=st)out.push(t);return {ticks:out,st};};}
pbCap=czCap;pbDrawer=function(){return '';};
renderExplorer=function(){const el=document.getElementById('explorer');if(!el)return;el.innerHTML=czPanel(el.dataset.boat);bindExplorer();};
/* axe du temps : chaque libellé une seule fois */
{const tl=tickLbl,seen=new Set();tickLbl=function(t,st,first){if(first)seen.clear();const l=tl(t,st,first);if(seen.has(l))return '';seen.add(l);return l;};}
{const r0=render;render=function(){const pbb=document.getElementById('pbbody'),sc=S.cz.keep&&pbb?pbb.scrollTop:null;S.cz.keep=false;const r=r0.apply(this,arguments);if(sc!=null){const nb=document.getElementById('pbbody');if(nb)nb.scrollTop=sc;}if(route()==='bateaux'&&document.getElementById('explorer')){renderExplorer();if(S.cz.scroll){S.cz.scroll=false;{const r=document.querySelector('.cz-row.on');if(r)r.scrollIntoView({block:'center'});}}}return r;};}
/* clics : avant ceux de la page Bateaux (phase de capture sur window) */
window.addEventListener('click',e=>{const t=e.target.closest&&e.target;if(!t)return;
  if(t.closest('[data-pbcap],[data-pbsel],[data-pbdesel]')){S.cz.fam=null;S.cz.keys=[];S.ex.z=null;}
},true);
document.addEventListener('click',e=>{const t=e.target.closest&&e.target;if(!t)return;let x;
  if(x=t.closest('[data-pdtoast]')){toast(x.dataset.pdtoast);return;}
  if(x=t.closest('[data-czf]')){S.cz.f=x.dataset.czf;render();return;}if(t.closest('[data-czall]')){S.cz.all=!S.cz.all;render();return;}
  if(x=t.closest('[data-czgo]')){const [id,k]=x.dataset.czgo.split('|');S.pb.sel=id;S.pb.view='cap';S.pb.drawer=false;S.cz.fam=czFamOf(k);S.cz.keys=[k];S.cz.scroll=true;S.cz.offPer=null;S.ex.z=null;S.ex.per='7j';S.ex.mode='cartes';
    if(route()==='bateaux')render();else location.hash='#bateaux';return;}
  if(x=t.closest('[data-czk]')){e.stopPropagation();const k=x.dataset.czk,f=x.dataset.czfam;S.ex.z=null;
    if(S.cz.fam!==f){S.cz.fam=f;S.cz.keys=[k];S.ex.mode='cartes';}
    else if(S.cz.keys.includes(k)){S.cz.keys=S.cz.keys.filter(y=>y!==k);if(!S.cz.keys.length)S.cz.fam=null;}
    else S.cz.keys=[...S.cz.keys,k];
    hideTip();S.cz.keep=true;render();const b=document.querySelector(`[data-czk="${k}"]`);if(b)b.focus({preventScroll:true});}
},true);

/* ======================= PROD : même taille à l'écran que l'app actuelle, même si l'écran ou le navigateur est mis à l'échelle (125 %…) ======================= */
function prodScale(){const r=window.devicePixelRatio||1,z=r>1.05?Math.round(100/r)/100:1;document.body.style.zoom=z===1?'':String(z);document.documentElement.style.setProperty('--iz',String(1/z));}
prodScale();addEventListener('resize',prodScale);

/* ======================= PROD : barre de gauche à l'identique de l'app actuelle ======================= */
I.pcol='<path d="M4 4V20M20 12H9M14 7L9 12L14 17"/>';
tbBtn=function(){document.querySelectorAll('.side > .logo [data-tbtog]').forEach(b=>b.remove());document.querySelectorAll('.pgbar, .mobbar').forEach(h=>{if(h.querySelector('[data-tbtog]'))return;const b=document.createElement('button');b.className='tbtog';b.type='button';b.dataset.tbtog='';h.appendChild(b);});tbApply();};
{const rn=renderNav;renderNav=function(){rn.apply(this,arguments);const me=document.getElementById('me');if(!me)return;const P=PEOPLE[S.user];
  me.innerHTML=`<span class="pme">${ic('user',26)}<b>${esc(P.n)}</b></span><button class="btn btn-ghost btn-icon pcol" data-pdtoast="Replier le menu (démo)" title="Replier le menu" aria-label="Replier le menu">${ic('pcol',24)}</button><span class="pfoot"></span>`;
  if(typeof tbBtn==='function')tbBtn();};}
renderNav();

/* ======================= PROD v55 : recherche universelle, page Bateaux liste → aperçu → capteurs en grand, fiche client ======================= */
/* modèles d'exemple (l'app actuelle les affiche avec le bateau) */
{const M={b1:'Oceanis 30.1',b2:'Antares 9',b3:'Flyer 8',b4:'Cap Camarat 7.5',b5:'Swift Trawler 41',b6:'Merry Fisher 795',b7:'First 27'};S.boats.forEach(b=>{if(M[b.id]&&!b.model)b.model=M[b.id];});}
const pGo=h=>{if(location.hash==='#'+h)render();else location.hash='#'+h;};
function pOpenBoat(id){S.pb.sel=id;S.pb.view='apercu';S.cz.fam=null;S.cz.keys=[];S.cz.offPer=null;pGo('bateaux');}
function pOpenCurve(id,k){S.pb.sel=id;S.pb.view='cap';S.pb.drawer=false;S.cz.fam=czFamOf(k);S.cz.keys=[k];S.cz.scroll=true;S.cz.offPer=null;S.ex.z=null;S.ex.per='7j';S.ex.mode='cartes';pGo('bateaux');}
S.cl={sel:null,q:''};
function pOpenClient(n){S.cl.sel=n;pGo('clients');}

/* ---------- recherche : bateaux, clients, capteurs ---------- */
const CZ_SYN={batt:['batterie de service','batterie service','batterie','tension'],battM:['batterie moteur','demarrage'],quai:['prise de quai','quai','courant'],sol:['solaire','panneau'],porte:['porte'],mvt:['mouvement','presence'],cale:['cale','voie d eau'],fumee:['fumee','incendie'],hum:['humidite','moisissure'],temp:['temperature'],pres:['pression','barometre'],eh:['moteur','regime'],carb:['carburant','gasoil','essence'],eau:['eau douce'],noires:['eaux noires'],sig:['reseau','signal','gsm'],hubB:['batterie du boitier','boitier'],sat:['satellite','gps']};
const CZ_STDOT={al:'crit',wa:'warn',ok:'ok',nd:'off'};
function pSearch(qRaw){const q=norm(qRaw.trim()).replace(/[’'`]/g,' '),G=[];if(!q)return G;const B=pbBoats();
  let bt=null,bl=0;B.forEach(b=>{const k=norm(b.name);if(k.length>=3&&q.includes(k)&&k.length>bl){bt=b;bl=k.length;}});
  const rest=' '+(bt?q.replace(norm(bt.name),' '):q)+' ';
  let ks=[];for(const k in CZ_SYN){const w=CZ_SYN[k].filter(x=>rest.includes(x)).sort((a,b)=>b.length-a.length)[0];if(w)ks.push([k,w.length]);}
  if(ks.length){const mx=Math.max(...ks.map(x=>x[1]));ks=ks.filter(x=>x[1]>=mx-2).map(x=>x[0]);}
  const sens=[];if(ks.length)(bt?[bt]:B.filter(b=>V[b.id])).forEach(b=>ks.forEach(k=>{if(!czHas(b.id,k))return;const v=czLast(b.id,k),st=czState(b.id,k,v);sens.push({b,k,v,st});}));
  sens.sort((p,q2)=>CZ_R[p.st]-CZ_R[q2.st]);
  const bt2=B.filter(b=>[b.name,b.model,b.hin,b.order].some(x=>x&&norm(x).includes(q))||(bt===b&&!ks.length)).slice(0,5);
  if(bt2.length)G.push({t:'Bateaux',items:bt2.map(b=>{const hinHit=b.hin&&norm(b.hin).includes(q)&&!norm(b.name).includes(q),ordHit=b.order&&norm(b.order).includes(q)&&!norm(b.name).includes(q);
    return {i:'boat',h:hl(b.name,q),sub:`${esc(b.owner||'Sans client')} · ${esc(b.status)}${b.model?' · '+hl(b.model,q):''}${hinHit?' · HIN '+hl(b.hin,q):''}${ordHit?' · commande '+hl(b.order,q):''}`,go:()=>pOpenBoat(b.id)};})});
  const owners=[...new Set(B.map(b=>b.owner).filter(Boolean))].filter(o=>norm(o).includes(q)).slice(0,4);
  if(owners.length)G.push({t:'Clients',items:owners.map(o=>{const n=B.filter(b=>b.owner===o);return {i:'user',h:hl(o,q),sub:n.map(b=>esc(b.name)).join(', '),go:()=>pOpenClient(o)};})});
  if(sens.length)G.push({t:'Capteurs',items:sens.slice(0,6).map(x=>({i:'pulse',h:`${esc(x.b.name)} › <b>${esc(XS[x.k].l)}</b> : ${czVal(x.k,x.v)}`,sub:`${CZ_ST[x.st][0]} · famille ${esc(czFamOf(x.k))} · ouvrir la courbe`,st:CZ_STDOT[x.st],mk:czMark(x.k,x.st,x.v),go:()=>pOpenCurve(x.b.id,x.k)}))});
  return G;}
syncSearchBar=function(){const q=document.getElementById('gq');if(!q)return;GS.global=true;q.placeholder='Rechercher un bateau, un client, un HIN, un capteur…';q.setAttribute('aria-label','Rechercher un bateau, un client, un HIN ou un capteur');if(document.activeElement!==q)q.value='';GS.q=q.value;};
renderResults=function(){const box=document.getElementById('gres');if(!box)return;GS.global=true;if(!GS.open){box.hidden=true;return;}
  const q=GS.q.trim();GS.items=[];let html='';
  if(!q)html=`<div class="gsec gtip">${ic('search',18)}<span>Cherchez un bateau (nom, modèle, HIN, n° de commande), un client, ou le capteur d’un bateau : « batterie Princess 2 ».</span></div>`;
  else{const G=pSearch(q);
    if(!G.length)html=`<div class="gsec"><div class="gempty">Aucun résultat pour « ${esc(q)} ».</div><div class="gt">La recherche porte sur</div><ul class="gtypes"><li><b>Bateaux</b> : nom, modèle, n° de coque (HIN), n° de commande</li><li><b>Clients</b> : nom</li><li><b>Capteurs</b> d’un bateau : « batterie Princess 2 »</li></ul></div>`;
    else{let n=0;html=G.map(g=>`<div class="gsec"><div class="gt">${esc(g.t)}</div>${g.items.map(it=>{GS.items.push(it);const k=n++;return `<button class="gitem ${k===GS.sel?'on':''}" data-gi="${k}" role="option" aria-selected="${k===GS.sel}">${it.mk||`<span class="gi">${ic(it.i,20)}</span>`}<span class="gx"><span class="gh">${it.h}</span><span class="gs">${it.sub}</span></span></button>`;}).join('')}</div>`).join('');}}
  box.innerHTML=html;box.hidden=false;const on=box.querySelector('.gitem.on');if(on)on.scrollIntoView({block:'nearest'});};
{const gq=document.getElementById('gq');if(gq)gq.closest('.gbar').classList.add('pgbar');syncSearchBar();tbBtn();}

/* ---------- aperçu d'un bateau ---------- */
function czWhy(id,k){const a=czAl(id,k),f=x=>x==null?'':fv(k,x);
  return ({batt:`Sous ${f(a)}, la batterie de service se vide : les équipements à bord peuvent s’arrêter.`,battM:`Sous ${f(a)}, le moteur risque de ne pas démarrer.`,quai:'Le bateau ne reçoit plus de courant du ponton : les batteries ne se rechargent plus.',hum:`Au-dessus de ${f(a)}, la cabine risque de moisir.`,sig:'Le boîtier capte mal le réseau : les données arrivent en retard.',hubB:'La batterie du boîtier est faible : il peut s’éteindre.',carb:'Le réservoir de carburant est presque vide.',eau:'Le réservoir d’eau douce est presque vide.',noires:'Le réservoir d’eaux noires est presque plein.',pres:'La pression baisse vite : du mauvais temps arrive.',cale:'De l’eau est détectée dans la cale.',fumee:'De la fumée est détectée à bord.'}[k])||'La valeur sort de la plage normale.';}
function paView(b){const v=V[b.id],off=czOff(b.id),A=v?czAlerts().filter(a=>a.b.id===b.id):[];
  const card=a=>`<article class="pa-c"><div class="pa-ct">${czBadge(a.st)}<b>${esc(XS[a.k].l)} : ${czVal(a.k,a.v)}</b></div><span class="pa-since">depuis ${czWhen(a.t0)}</span><p>${esc(czWhy(b.id,a.k))}</p><button class="btn btn-out pa-cv" data-czgo="${b.id}|${a.k}">${ic('pulse',20)} Voir la courbe</button></article>`;
  return `<div class="pb-r pa"><div class="pa-in">
    <header class="pa-h">${pbLogo(b)}<div class="pa-t"><h2>${esc(b.name)}</h2><span>${esc(b.model||'Modèle non renseigné')} · ${esc(b.owner||'Aucun client')}</span></div>${pbChip(b.status)}</header>
    <dl class="pa-f"><div><dt>HIN</dt><dd><span>${esc(b.hin||'—')}</span>${b.hin?`<button class="btn btn-ghost btn-icon" data-pacopy="${esc(b.hin)}" title="Copier le HIN" aria-label="Copier le HIN ${esc(b.hin)}">${ic('copy',20)}</button>`:''}</dd></div><div><dt>N° de commande</dt><dd><span>${esc(b.order||'—')}</span></dd></div></dl>
    <section class="pa-s" aria-labelledby="pans"><h3 id="pans">Notifications${v?` <span class="pa-n">${A.length}</span>`:''}</h3>
      ${!v?`<p class="pa-void">${ic('wifioff',22)} Ce bateau n’envoie pas encore de données</p>`:(off?`<p class="cz-offb">${ic('wifioff',20)}<span><b>Boîtier hors ligne</b> · Dernière valeur reçue le ${czAt(czT(b.id))}</span></p>`:'')+(A.length?A.map(card).join(''):`<p class="pa-ok">${ic('check',20)} Aucune notification : tous les capteurs sont normaux</p>`)}</section>
    <dl class="pa-f"><div><dt>Dernière mise à jour</dt><dd><span>${v?(off?'le '+czAt(czT(b.id)):esc(v.lastSeen||'—')):'—'}</span></dd></div><div><dt>Dernier document</dt><dd><span>${b.status==='Vendu'?'Certificat de garantie · 12/04/2026':'Bon de commande · 03/09/2026'}</span></dd></div></dl>
  </div><footer class="pa-ft"><button class="btn btn-out pb-btn" data-pafiche>Voir la fiche</button>${v?`<button class="btn btn-pri pb-btn" data-pacap>${ic('pulse',20)} Ouvrir Insights</button>`:''}</footer></div>`;}
/* ---------- vue capteurs en grand ---------- */
function pbBig(b){const F=czFams(b.id),w=czOff(b.id)?'off':F.some(f=>f.al)?'al':F.some(f=>f.wa)?'wa':'ok';
  return `<div class="pb pb-big"><div class="pb-r"><header class="pb-hd pbg-h"><button class="btn btn-ghost btn-icon" data-pbback title="Retour à la liste" aria-label="Retour à la liste des bateaux">${ic('back',24)}</button>${pbLogo(b)}<div class="pbg-t"><h2>${esc(b.name)} · Insights</h2><span>${esc(b.owner||'Aucun client')} · ${esc(b.model||'Modèle non renseigné')}</span></div>${czBadge(w)}<button class="btn btn-out pb-btn" data-pafiche>${ic('boat',20)} Voir la fiche bateau</button></header>
    ${czSplit(b)}</div></div>`;}
{const vb=vBateaux;vBateaux=function(){const b=S.pb.sel?pbBoat(S.pb.sel):null;S.pb.big=false;
  if(b&&S.pb.view==='cap'&&V[b.id]){S.pb.big=true;return pbBig(b);}
  if(b&&(S.pb.view==='apercu'||(S.pb.view==='cap'&&!V[b.id]))){const t=document.createElement('div');t.innerHTML=vb();const l=t.querySelector('.pb-l');return `<div class="pb">${l?l.outerHTML:''}${paView(b)}</div>`;}
  return vb();};}
/* ---------- fiche client ---------- */
function vClientsP(){const B=pbBoats(),O=[...new Set(B.map(b=>b.owner).filter(Boolean))].sort((a,c)=>a.localeCompare(c)),q=norm(S.cl.q||''),L=O.filter(o=>!q||norm(o).includes(q)),sel=S.cl.sel&&O.includes(S.cl.sel)?S.cl.sel:null;
  const list=`<div class="pb-l"><div class="pb-lh"><div class="pb-lt"><h1>Mes clients</h1></div><div class="pb-sr"><label class="pb-in">${ic('search',22)}<input id="clq" type="search" placeholder="Rechercher" value="${esc(S.cl.q||'')}" aria-label="Rechercher un client" autocomplete="off"></label></div></div>
    <div class="pb-li">${L.map(o=>{const n=B.filter(b=>b.owner===o).length;return `<button class="pb-it ${o===sel?'on':''}" data-clsel="${esc(o)}" aria-pressed="${o===sel}"><span class="pb-logo" aria-hidden="true">${esc(o[0].toUpperCase())}</span><span class="pb-it-t"><b>${esc(o)}</b><span>${n} bateau${n>1?'x':''}</span></span></button>`;}).join('')||'<div class="pb-none">Aucun client ne correspond.</div>'}</div></div>`;
  if(!sel)return `<div class="pb">${list}<div class="pb-r pb-r0"><div class="pb-void"><span class="pb-void-i">${ic('users',40)}</span><b>Choisissez un client à afficher</b><span>Aucun client sélectionné</span></div></div></div>`;
  const bs=B.filter(b=>b.owner===sel);
  return `<div class="pb">${list}<div class="pb-r pa"><div class="pa-in"><header class="pa-h"><span class="pb-logo" aria-hidden="true">${esc(sel[0].toUpperCase())}</span><div class="pa-t"><h2>${esc(sel)}</h2><span>Client · ${bs.length} bateau${bs.length>1?'x':''}</span></div></header>
    <section class="pa-s"><h3>Bateaux</h3>${bs.map(b=>`<button class="pb-it" data-clboat="${b.id}"><span class="pb-it-t"><b>${esc(b.name)}</b><span>${esc(b.model||'')}${b.hin?' · HIN '+esc(b.hin):''}</span></span>${pbChip(b.status)}${ic('chev',20)}</button>`).join('')}</section></div></div></div>`;}
{const ve=vEmpty;vEmpty=function(t){return t==='Clients'?vClientsP():ve.apply(this,arguments);};}
document.addEventListener('input',e=>{if(e.target.id==='clq'){S.cl.q=e.target.value;const p=e.target.selectionStart;render();const n=document.getElementById('clq');if(n){n.focus();n.setSelectionRange(p,p);}}});
/* ---------- clics (avant ceux de la page Bateaux) ---------- */
window.addEventListener('click',e=>{const t=e.target.closest&&e.target;if(!t)return;let x;
  if(x=t.closest('[data-pbsel]')){e.stopPropagation();S.pb.sel=x.dataset.pbsel;S.pb.view='apercu';S.pb.drawer=false;S.cz.fam=null;S.cz.keys=[];S.cz.offPer=null;render();return;}
  if(t.closest('[data-pbback]')&&route()==='bateaux'){e.stopPropagation();S.pb.view='apercu';render();const r=document.querySelector('.pb-it.on');if(r)r.focus();return;}
  if(t.closest('[data-pafiche]')){e.stopPropagation();S.pb.view='fiche';render();return;}
  if(t.closest('[data-pacap]')){e.stopPropagation();S.pb.view='cap';S.cz.fam=null;S.cz.keys=[];render();return;}
  if(x=t.closest('[data-pacopy]')){e.stopPropagation();const v=x.dataset.pacopy;try{navigator.clipboard.writeText(v);}catch(_){}toast('HIN copié : '+v);return;}
  if(x=t.closest('[data-clsel]')){S.cl.sel=x.dataset.clsel;render();return;}
  if(x=t.closest('[data-clboat]')){pOpenBoat(x.dataset.clboat);return;}
},true);

/* courbes : dessinées à la largeur réelle (pas d'agrandissement des textes) */
exMeasure=function(cards){const el=document.getElementById('explorer');let w=el&&el.clientWidth?el.clientWidth:(innerWidth<760?innerWidth-60:900);if(cards&&w>=760&&S.ex.show.length>1)w=(w-14)/2;w-=36;XW=Math.max(300,Math.min(1600,Math.round(w)));XL=XW<480?40:50;};

/* ======================= PROD : page Bateaux comme la page allégée (liste en tableau, aperçu à droite) ======================= */
const ptNum=b=>b.order?'#'+String(b.order).replace(/\D/g,'').slice(-3):'';
const ptCnt=b=>V[b.id]?czAlerts().filter(a=>a.b.id===b.id).length:0;
function ptList(split){const L=pbBoats(),sel=S.pb.sel;
  const row=b=>{const n=ptCnt(b),on=b.id===sel;return `<button class="pt-row ${on?'on':''}" data-pbsel="${b.id}" aria-pressed="${on}"><span class="pt-c1">${pbLogo(b)}<b>${esc(b.name)}</b>${b.model?`<span class="pt-m">${esc(b.model)}</span>`:''}${ptNum(b)?`<span class="pt-m">${ptNum(b)}</span>`:''}</span><span class="pt-c2">${esc(b.owner||'—')}</span><span class="pt-c3">${pbChip(b.status)}</span><span class="pt-c4">${V[b.id]?czAlerts().filter(x=>x.b.id===b.id).map(x=>`<span class="pt-mk" title="${esc(XS[x.k].l)} : ${CZ_ST[x.st][0]}">${czMark(x.k,x.st,x.v)}<span class="sr">${esc(XS[x.k].l)} : ${CZ_ST[x.st][0]}</span></span>`).join(''):''}${n?`<span class="pb-cnt" aria-label="${n} notification${n>1?'s':''}">${n}</span>`:''}</span></button>`;};
  return `<section class="pt-l" aria-labelledby="ptt"><div class="pt-h"><h1 id="ptt">Mes bateaux <span>${L.length}</span></h1><button class="btn btn-out btn-icon pt-ib" data-pdtoast="Filtres (démo)" title="Filtrer" aria-label="Filtrer">${ic('filter',22)}</button><button class="btn btn-pri btn-icon pt-ib" data-pdtoast="Ajouter un bateau (démo)" title="Ajouter un bateau" aria-label="Ajouter un bateau">${ic('boat',22)}</button></div>
    <div class="pt-th" aria-hidden="true"><span class="pt-c1">Nom du bateau</span><span class="pt-c2">Client</span><span class="pt-c3">Statut</span><span class="pt-c4"></span></div>
    <div class="pt-li">${L.map(row).join('')}</div></section>`;}
function ptPanel(b){const v=V[b.id],off=czOff(b.id),A=v?czAlerts().filter(a=>a.b.id===b.id):[],ttl=`${esc(b.name)}${b.model?' – '+esc(b.model):''}`;
  const card=a=>czNote(b,a,{boat:true});
  return `<aside class="pt-p" aria-label="Aperçu de ${esc(b.name)}"><header class="pt-ph">${pbLogo(b)}<h2>${ttl}</h2>${pbChip(b.status)}<button class="btn btn-out btn-icon" data-pbdesel title="Fermer l’aperçu" aria-label="Fermer l’aperçu">${ic('x',22)}</button></header>
    <div class="pt-pb"><p class="pt-kv">HIN : <b>${esc(b.hin||'—')}</b>${b.hin?`<button class="btn btn-ghost btn-icon" data-pacopy="${esc(b.hin)}" title="Copier le HIN" aria-label="Copier le HIN ${esc(b.hin)}">${ic('copy',20)}</button>`:''}</p><p class="pt-kv">N° de commande : <b>${esc(b.order||'—')}</b></p>
      <h3>Notifications :</h3>
      ${!v?`<p class="pa-void">${ic('wifioff',22)} Ce bateau n’envoie pas encore de données</p>`:(off?`<p class="cz-offb">${ic('wifioff',20)}<span><b>Boîtier hors ligne</b> · Dernière valeur reçue le ${czAt(czT(b.id))}</span></p>`:'')+(A.length?A.map(card).join(''):`<p class="pa-ok">${ic('check',20)} Aucune notification : tous les capteurs sont normaux</p>`)}
      <p class="pt-kv">Dernière mise à jour : <b>${v?(off?'le '+czAt(czT(b.id)):esc(v.lastSeen||'—')):'—'}</b></p><p class="pt-kv">Dernier document : <b>${b.status==='Vendu'?'Certificat de garantie · 12/04/2026':'Bon de commande · 03/09/2026'}</b></p></div>
    <footer class="pa-ft"><button class="btn btn-out pb-btn" data-pafiche>Voir la fiche</button>${v?`<button class="btn btn-pri pb-btn" data-pacap>${ic('pulse',20)} Ouvrir Insights</button>`:''}</footer></aside>`;}
{const vb=vBateaux;vBateaux=function(){const b=S.pb.sel?pbBoat(S.pb.sel):null;
  if(!b)return `<div class="pt">${ptList(false)}</div>`;
  if(S.pb.view==='apercu'||(S.pb.view==='cap'&&!V[b.id])){S.pb.big=false;return `<div class="pt pt-split">${ptList(true)}${ptPanel(b)}</div>`;}
  return vb();};}

/* ======================= PROD : tout tient dans l'écran (hauteur réelle disponible) + fiche bateau en pleine page ======================= */
function pFit(){const m=document.getElementById('main'),g=document.querySelector('.pgbar');if(!m)return;const h=m.clientHeight-(g?g.offsetHeight:0);if(h>200)document.documentElement.style.setProperty('--ph',h+'px');}
addEventListener('resize',()=>requestAnimationFrame(pFit));
{const vb2=vBateaux;vBateaux=function(){const b=S.pb.sel?pbBoat(S.pb.sel):null,html=vb2();
  if(!b||S.pb.view!=='fiche')return html;
  const t=document.createElement('div');t.innerHTML=html;const pb=t.querySelector('.pb');if(!pb)return html;
  const l=pb.querySelector('.pb-l');if(l)l.remove();pb.classList.add('pb-big','pb-fiche');
  const hdt=pb.querySelector('.pb-hdt');if(hdt)hdt.insertAdjacentHTML('afterbegin',`<button class="btn btn-ghost btn-icon" data-pbback title="Retour à la liste des bateaux" aria-label="Retour à la liste des bateaux">${ic('back',24)}</button>`);
  return t.innerHTML;};}
{const r1=render;render=function(){const r=r1.apply(this,arguments);pFit();return r;};}
pFit();

/* bouton Avis : dans la barre du haut, il ne cache plus les boutons des pages */
{const f0=fbBtn;fbBtn=function(){f0.apply(this,arguments);const f=document.getElementById('fbbtn'),g=document.querySelector('.pgbar');if(f&&g&&f.parentElement!==g)g.appendChild(f);};}

/* guide de chaque famille (le « i » de l'exploratoire) */
const CZ_FID={'Système':'systeme','Énergie':'energie','Sécurité':'securite','Environnement':'environnement','Usage':'usage'};

/* ======================= PROD : même repère pour un capteur partout (icône dans un cercle, anneau rouge = Alerte, orange = À surveiller, toujours avec le mot) ======================= */
const czFrac=(k,v)=>{if(v==null||isNaN(v))return null;const c=XS[k];if(!c||c.bin)return null;if(c.u==='%')return v/100;if(k==='sig')return v/5;if(k==='batt'||k==='battM')return (v-11)/2;return null;};
const czMark=(k,st,v)=>{const f=czFrac(k,v);if(f==null)return `<span class="cz-mk is-${st}" aria-hidden="true">${ic(CZ_IC[k]||'pulse',22)}</span>`;const C=2*Math.PI*19,p=Math.max(0.04,Math.min(1,f));return `<span class="cz-mk has-ring is-${st}" aria-hidden="true"><svg class="cz-ring" viewBox="0 0 44 44"><circle cx="22" cy="22" r="19" class="rb"/><circle cx="22" cy="22" r="19" class="rf" stroke-dasharray="${(p*C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 22 22)"/></svg>${ic(CZ_IC[k]||'pulse',22)}</span>`;};
/* cartes « Capteurs » de la fiche bateau : les capteurs en alerte ressortent et s'ouvrent sur leur courbe */
function czTiles(b){const v=V[b.id];if(!v)return null;
  const base=[['eh','Heures moteur'],['battM','Batteries moteur'],['batt','Batterie<br>de service']];
  const T=base.map(([k,l])=>{if(k==='eh')return {k,l,val:v.eh!=null?`${nf(v.eh)} h`:'—',st:v.eh!=null?'ok':'nd',hours:true};const x=czLast(b.id,k);return {k,l,val:czVal(k,x),st:czState(b.id,k,x),v:x};});
  czAlerts().filter(a=>a.b.id===b.id&&!T.some(t=>t.k===a.k)).forEach(a=>T.push({k:a.k,l:esc(XS[a.k].l),val:czVal(a.k,a.v),st:a.st,v:a.v}));
  T.sort((p,q)=>(CZ_R[p.st]<2?CZ_R[p.st]:2)-(CZ_R[q.st]<2?CZ_R[q.st]:2));
  return T.map(t=>{const hot=t.st==='al'||t.st==='wa',inner=`${czMark(t.k,t.st,t.v)}<span>${t.l}</span><b>${t.val}</b>${hot?czBadge(t.st):t.st==='nd'?'<span class="cz-tnd">Pas de donnée</span>':''}`;
    return t.hours?`<div class="pb-tile cz-t is-${t.st}">${inner}</div>`:`<button class="pb-tile cz-t is-${t.st}" data-czgo="${b.id}|${t.k}" title="Voir la courbe" aria-label="${t.l.replace('<br>',' ')} : ${t.val}${hot?', '+CZ_ST[t.st][0]:''}. Voir la courbe">${inner}</button>`;}).join('');}
{const vb3=vBateaux;vBateaux=function(){const html=vb3(),b=S.pb.sel?pbBoat(S.pb.sel):null;if(!b||S.pb.view!=='fiche')return html;
  const tl=czTiles(b);if(!tl)return html;const t=document.createElement('div');t.innerHTML=html;const g=t.querySelector('.pb-tiles');if(g)g.innerHTML=tl;return t.innerHTML;};}

/* notifications de la fiche : mêmes données et même repère que l'aperçu et « À traiter » */
{const vb4=vBateaux;vBateaux=function(){const html=vb4(),b=S.pb.sel?pbBoat(S.pb.sel):null;if(!b||S.pb.view!=='fiche'||!V[b.id])return html;
  const A=czAlerts().filter(a=>a.b.id===b.id),t=document.createElement('div');t.innerHTML=html;const ul=t.querySelector('.pb-nl');if(!ul)return html;
  ul.innerHTML=A.map(a=>`<li class="czn-li">${czNote(b,a)}</li>`).join('');
  return t.innerHTML;};}

/* ======================= PROD v56 : une seule carte de notification capteur (badge + picto, valeurs en mots) ======================= */
/* valeur lisible : un mot pour les capteurs oui / non, « Pas de donnée » quand rien n'arrive */
function czWord(k,v){if(v==null||isNaN(v))return 'Pas de donnée';
  if(k==='quai')return v<50?'Débranchée':'Branchée';
  if(k==='cale')return v>=.5?'Eau détectée':'Sec';
  if(k==='fumee')return v>=.5?'Fumée détectée':'Pas de fumée';
  if(k==='porte')return v>=.5?'Ouverte':'Fermée';
  if(k==='mvt')return v>=.5?'Présence':'Personne';
  return fv(k,v);}
/* la carte (aperçu, fiche, page Notifications) ou la ligne (À traiter) */
function czNote(b,a,o){o=o||{};const name=esc(czLabel(b.id,a.k)),val=czWord(a.k,a.v),since=`depuis ${czWhen(a.t0)}`,bt=`${esc(b.name)}${b.model?' – '+esc(b.model):''}${ptNum(b)?' '+ptNum(b):''}`;
  if(o.form==='row')return `<li><button class="pd-row" data-czgo="${b.id}|${a.k}">${czMark(a.k,a.st,a.v)}${czBadge(a.st)}<b>${esc(b.name)}</b><span class="pd-cv">${name} : ${val}</span><span class="pd-since">${since}</span>${ic('chev',20)}</button></li>`;
  return `<article class="czn"><div class="czn-h">${czMark(a.k,a.st,a.v)}<div class="czn-t"><b>${name} <span>(${val})</span></b><span>${since}</span></div>${czBadge(a.st)}</div>
    ${o.boat?`<span class="czn-b">${bt}</span>`:''}<div class="czn-f"><p>${esc(czWhy(b.id,a.k))}</p><button class="btn btn-out btn-icon" data-czgo="${b.id}|${a.k}" title="Voir la courbe" aria-label="Voir la courbe : ${name}">${ic('eye',22)}</button></div></article>`;}
/* page Notifications : toutes les notifications capteur du parc, dans l'ordre de « À traiter » */
vNotifs=function(){const A=czAlerts();
  return `<div class="pd"><div class="pd-top"><h1 class="pd-title">Notifications</h1></div><div class="pd-body"><section class="pd-sec">
    <div class="pd-sh"><h2>${ic('bell',26)} Capteurs hors seuil <span class="pa-n">${A.length}</span></h2></div>
    ${A.length?`<div class="czn-g">${A.map(a=>czNote(a.b,a,{boat:true})).join('')}</div>`:`<p class="pd-none">${ic('check',20)} Aucun capteur à regarder</p>`}</section></div></div>`;};
paView=function(b){return ptPanel(b);};

/* ======================= PROD : tableau de bord sur un seul écran (toutes les infos visibles en arrivant) ======================= */
{const vd=vDashboard;vDashboard=function(){const t=document.createElement('div');t.innerHTML=vd();
  const q=s=>t.querySelector(s),cards=[...t.querySelectorAll('.pd-g3>.pd-c')],tt=q('.pd-tt'),conn=[...t.querySelectorAll('.pd-st>.pd-c')][0];
  const [ventes,stocks,insp]=cards;const kpi=(l,v,i)=>`<section class="pd-c pd-k"><div class="pd-kh"><span>${l}</span><button class="btn btn-ghost btn-icon pd-i" data-pdtoast="${i}" aria-label="En savoir plus : ${l}">${ic('info',20)}</button></div><b>${v}</b></section>`;
  const nCli=new Set(S.boats.map(b=>(b.owner||'').toLowerCase()).filter(Boolean)).size;
  const filt=q('.pd-filt');
  return `<div class="pd pd-fit"><div class="pd-top pd-top2"><h1 class="pd-title">Tableau de bord</h1>${filt?filt.outerHTML:''}</div>
    <div class="pd-body pd-grid">
      <div class="pd-a">${tt?tt.outerHTML:''}</div>
      <div class="pd-b">${insp?insp.outerHTML:''}</div>
      <div class="pd-c1">${ventes?ventes.outerHTML:''}</div>
      <div class="pd-c2">${stocks?stocks.outerHTML:''}</div>
      <div class="pd-c3">${conn?conn.outerHTML:''}</div>
      <div class="pd-c4">${kpi('Taux d’activation','83 %','Bateaux livrés avec le boîtier activé')}${kpi('Taux de renouvellement','100 %','Abonnements renouvelés à leur échéance')}${kpi('Disponibles au retrofit','4 bateaux','Bateaux qui peuvent recevoir un boîtier')}${kpi('Clients rattachés',String(nCli),'Propriétaires rattachés à vos bateaux')}</div>
    </div></div>`;};}

/* bulle au survol des graphiques du tableau de bord (comme l'app actuelle), aussi au clavier */
let pdTipOn=false;
function pdTip(el,cx,cy){const t=TIP();t.replaceChildren();const h=document.createElement('span');h.textContent=el.dataset.pdtip;const r=document.createElement('div');r.className='trow';const k=document.createElement('i');k.style.background=el.dataset.pdc;const v=document.createElement('b');v.textContent=el.dataset.pdv;r.append(k,v);t.append(h,r);t.hidden=false;pdTipOn=true;
  const w=t.offsetWidth,hh=t.offsetHeight;let left=cx+16,top=cy-hh-12;if(left+w>innerWidth-8)left=cx-w-16;if(top<8)top=cy+16;t.style.left=Math.max(8,left)+'px';t.style.top=top+'px';}
document.addEventListener('pointermove',e=>{const el=e.target.closest&&e.target.closest('[data-pdtip]');if(el)pdTip(el,e.clientX,e.clientY);else if(pdTipOn){pdTipOn=false;hideTip();}});
document.addEventListener('focusin',e=>{const el=e.target.closest&&e.target.closest('[data-pdtip]');if(el){const r=el.getBoundingClientRect();pdTip(el,r.left+r.width/2,r.top);}});
document.addEventListener('focusout',e=>{if(pdTipOn&&e.target.closest&&e.target.closest('[data-pdtip]')){pdTipOn=false;hideTip();}});

/* fiche bateau : abonnements Fleet et Insight (comme l'app actuelle) */
const PB_SUB={b2:{fleet:['Fleet+','14 avr. 2027'],ins:'12 nov. 2027'},b3:{fleet:['Fleet','3 mars 2027'],ins:'3 mars 2027'},b4:{fleet:['Fleet','22 janv. 2027'],ins:null},b6:{fleet:['Fleet+','8 juin 2027'],ins:'8 juin 2027'},b7:{fleet:['Fleet','30 sept. 2027'],ins:null}};
function pbSubs(b){const s=PB_SUB[b.id];
  const fleet=s?`<section class="pb-c pb-sub"><div class="pb-ch"><h3>Abonnement Fleet</h3><span class="pb-subb is-fleet">${ic('anchor',16)}${s.fleet[0]}</span></div><div class="pb-cb"><p class="pb-subl"><span>Renouvellement le :</span> <b>${s.fleet[1]}</b></p><button class="btn btn-out pb-btn pb-subg" data-pbtoast="Gérer l’abonnement ${s.fleet[0]} (démo)">Gérer</button></div></section>`
    :`<section class="pb-c pb-sub"><div class="pb-ch"><h3>Abonnement Fleet</h3><span class="pb-subb is-none">Aucun</span></div><div class="pb-cb"><p class="pb-subl"><span>Ce bateau n’a pas d’abonnement Fleet.</span></p><button class="btn btn-out pb-btn pb-subg" data-pbtoast="Souscrire un abonnement Fleet (démo)">Souscrire</button></div></section>`;
  const ins=s&&s.ins?`<section class="pb-c pb-sub"><div class="pb-ch"><h3>Abonnement Insight</h3><span class="pb-subb is-ins">${ic('anchor',16)}Insight</span></div><div class="pb-cb"><p class="pb-subl"><span>Prendra fin le :</span> <b>${s.ins}</b></p></div></section>`
    :`<section class="pb-c pb-sub"><div class="pb-ch"><h3>Abonnement Insight</h3><span class="pb-subb is-none">Aucun</span></div><div class="pb-cb"><p class="pb-subl"><span>Ce bateau n’a pas d’abonnement Insight.</span></p></div></section>`;
  return fleet+ins;}
{const vb5=vBateaux;vBateaux=function(){const html=vb5(),b=S.pb.sel?pbBoat(S.pb.sel):null;if(!b||S.pb.view!=='fiche')return html;
  const t=document.createElement('div');t.innerHTML=html;const gl=[...t.querySelectorAll('.pb-c')].find(c=>{const h=c.querySelector('h3');return h&&h.textContent.trim()==='Gestion locative';});
  if(gl)gl.insertAdjacentHTML('afterend',pbSubs(b));else{const col=t.querySelector('.pb-col');if(col)col.insertAdjacentHTML('beforeend',pbSubs(b));}
  return t.innerHTML;};}

/* ======================= PROD : Activités du bateau (comme l'app actuelle), ouvertes depuis la fiche ======================= */
I.bookmark='<path d="M19 21L12 16L5 21V5C5 3.9 5.9 3 7 3H17C18.1 3 19 3.9 19 5V21Z"/>';
const PBA_TOWN={b2:'Les Sables-d’Olonne',b3:'Saint-Gilles-Croix-de-Vie',b4:'La Rochelle',b6:'Les Sables-d’Olonne',b7:'Pornic'};
const pbaCo=(la,lo)=>`${Math.abs(la).toFixed(4)}°${la>=0?'N':'S'} ${Math.abs(lo).toFixed(4)}°${lo>=0?'E':'W'}`;
const PBA_TRIPS=[['8 nov. 2026 à 10:12','8 nov. 2026 à 13:40','3 h 28 min','2 h 51 min','14,2 nm','5,0 kn','11,8 kn',2,[.004,-.006],[.002,-.003]],
  ['1 nov. 2026 à 14:05','1 nov. 2026 à 15:02','57 min','44 min','4,1 nm','5,6 kn','9,4 kn',1,[.001,-.002],[.003,.001]],
  ['18 oct. 2026 à 09:30','20 oct. 2026 à 17:15','2 j 7 h','9 h 12 min','48,6 nm','5,3 kn','14,1 kn',4,[-.002,-.004],[.004,.002]]];
function pbAct(b){const v=V[b.id],A=v?czAlerts().filter(a=>a.b.id===b.id):[],sub=PB_SUB[b.id],off=czOff(b.id),P=pbPos(b.id),town=PBA_TOWN[b.id]||'Port d’attache';
  const head=`<header class="pb-hd pba-h"><div class="pba-t">${pbLogo(b)}<h2>${esc(b.name)}</h2><button class="btn btn-ghost btn-icon" data-pbtoast="Renommer le bateau (démo)" title="Renommer" aria-label="Renommer le bateau">${ic('edit',20)}</button>${pbChip(b.status)}<span class="pba-chip">${!v?'Sans boîtier':off?'Hors ligne':'Amarré'}</span>${sub?`<span class="pb-subb is-fleet">${ic('anchor',16)}${sub.fleet[0]}</span>`:''}<button class="btn btn-ghost btn-icon pba-x" data-pbback title="Fermer" aria-label="Fermer et revenir à la liste">${ic('x',24)}</button></div>
    <div class="pba-tabs" role="tablist" aria-label="Fiche du bateau"><button role="tab" aria-selected="false" data-pafiche>Informations</button><button role="tab" aria-selected="true" class="on">Activités</button></div></header>`;
  const sw=(l,on)=>`<label class="pba-sw"><input type="checkbox" ${on?'checked':''} aria-label="${l}"><span aria-hidden="true"></span></label>`;
  const top=`<div class="pba-2"><section class="pb-c pba-c pba-port"><p><span>Port de stationnement :</span> <b>À renseigner</b></p><button class="btn btn-ghost btn-icon" data-pbtoast="Renseigner le port de stationnement (démo)" aria-label="Renseigner le port de stationnement">${ic('edit',20)}</button></section>
    <section class="pb-c pba-c pba-port"><p><b>Accès propriétaire</b></p>${sw('Accès propriétaire',true)}</section></div>`;
  const alert=`<section class="pb-c pba-c"><div class="pba-ch"><h3>Dernière alerte reçue</h3><span class="pba-cnt">${ic('alert',20)} ${A.length} alerte${A.length>1?'s':''}</span><a class="btn btn-out pba-more" href="#notifications">Voir tout ${ic('chev',18)}</a></div>
    ${!v?`<p class="pa-void">${ic('wifioff',22)} Ce bateau n’envoie pas encore de données</p>`:A.length?czNote(b,A[0]):`<p class="pa-ok">${ic('check',20)} Aucune alerte en cours</p>`}
    <button class="pb-link pba-thr" data-pbtoast="Paramètres des seuils (démo)">Paramètres des seuils ${ic('gear',20)}</button></section>`;
  const favK=v?czFavs(b.id).map(k=>{const vv=czLast(b.id,k);return {k,v:vv,st:czState(b.id,k,vv)};}):[];
  const fav=`<section class="pb-c pba-c"><div class="pba-ch"><h3>Capteurs favoris</h3>${v?`<button class="btn btn-out pba-more" data-pacap>Ouvrir Insights</button>`:''}</div>
    ${favK.length?`<div class="pba-favs">${favK.map(x=>`<div class="pba-fav"><button class="pba-fmain" data-czgo="${b.id}|${x.k}" aria-label="${esc(czLabel(b.id,x.k))} : ${czWord(x.k,x.v)}, ${CZ_ST[x.st][0]}. Voir la courbe"><span class="pba-fh">${czMark(x.k,x.st,x.v)}<span class="pba-ft"><b>${czWord(x.k,x.v)}</b><span>${esc(czLabel(b.id,x.k))}</span></span></span><span class="pba-ff">${czBadge(x.st)}<span>${off?'le '+czAt(czT(b.id)):'il y a 18 min'}</span></span></button><button class="btn btn-ghost btn-icon pba-bm cz-bm on" data-czfav="${b.id}|${x.k}" aria-pressed="true" title="Retirer des favoris" aria-label="Retirer ${esc(czLabel(b.id,x.k))} des favoris">${ic('bookmark',22)}</button></div>`).join('')}</div>`:`<p class="pa-void">${ic('bmplus',20)} Aucun capteur favori. Ajoutez-en depuis « Tous les capteurs » avec le signet.</p>`}</section>`;
  const trips=`<section class="pb-c pba-c"><div class="pba-ch"><h3>Vos derniers trajets</h3>${v?`<span class="pba-cnt">5 trajets</span><button class="btn btn-out pba-more" data-pbtoast="Tous les trajets (démo)">Voir tout ${ic('chev',18)}</button>`:''}</div>
    ${v?PBA_TRIPS.map((t,i)=>`<article class="pba-trip ${i===0?'on':''}"><div class="pba-tr"><div><b>${esc(town)}</b><span>${t[0]}</span><span>${pbaCo(P.lat+t[8][0],P.lon+t[8][1])}</span></div><div><b>${esc(town)}</b><span>${t[1]}</span><span>${pbaCo(P.lat+t[9][0],P.lon+t[9][1])}</span></div><span class="pba-tag">Trajet total</span></div>
      <dl class="pba-st">${[['hist','Totale',t[2]],['boat','Navigation',t[3]],['compass','Distance',t[4]],['gauge','Vitesse moyenne',t[5]],['gauge','Vitesse max',t[6]],['pin','Étapes',t[7]]].map(([i2,l,x])=>`<div><dt>${ic(i2,16)}${l}</dt><dd>${x}</dd></div>`).join('')}</dl></article>`).join(''):`<p class="pa-void">${ic('info',20)} Aucun trajet enregistré</p>`}</section>`;
  const right=`<section class="pb-c pba-c pba-mapc"><h3>Dernière position connue</h3><div class="pba-mw"><div class="pb-map pba-map" id="pbmap" role="region" aria-label="Carte : dernière position du bateau"></div>
      <div class="pba-geo"><span><b>Geofence</b><span>Manuel · 100 m</span></span><button class="btn btn-ghost btn-icon" data-pbtoast="Modifier la zone (démo)" aria-label="Modifier la zone de geofence">${ic('edit',20)}</button>${sw('Geofence',false)}</div>
      <div class="pba-pos">${ic('pin',16)}${pbaCo(P.lat,P.lon)} · ${ic('cal',16)}${esc(P.when)}</div></div></section>
    <section class="pb-c pba-c"><h3>Réservation</h3><label class="pba-sel"><span class="sr">Délai pour rentrer au port</span><select aria-label="Délai pour rentrer au port"><option>Délai pour rentrer au port</option><option>1 h</option><option>2 h</option><option>4 h</option><option>24 h</option></select></label></section>`;
  return `<div class="pb pb-big pba-page"><div class="pb-r">${head}<div class="pba"><div class="pba-l">${top}${alert}${fav}${trips}</div><div class="pba-r">${right}</div></div></div></div>`;}
/* la fiche : carte « Activités » sous Documents */
{const vb6=vBateaux;vBateaux=function(){const b=S.pb.sel?pbBoat(S.pb.sel):null;if(b&&S.pb.view==='act')return pbAct(b);const html=vb6();if(!b||S.pb.view!=='fiche')return html;
  const t=document.createElement('div');t.innerHTML=html;const card=`<section class="pb-c pba-actc"><div class="pb-ch"><h3>Activités</h3></div><div class="pb-cb"><button class="btn btn-out pb-btn pb-subg" data-pbact>Voir toutes les activités</button></div></section>`;
  const docs=[...t.querySelectorAll('.pb-c')].find(c=>{const h=c.querySelector('h3');return h&&h.textContent.trim()==='Documents';});
  if(docs)docs.insertAdjacentHTML('afterend',card);else{const cols=t.querySelectorAll('.pb-col');if(cols.length)cols[cols.length-1].insertAdjacentHTML('beforeend',card);}
  return t.innerHTML;};}
window.addEventListener('click',e=>{const t=e.target.closest&&e.target;if(!t)return;if(t.closest('[data-pbact]')){e.stopPropagation();S.pb.view='act';render();}},true);

/* ======================= PROD : capteurs favoris (ajouter / retirer) et modifier un capteur (nom affiché) ======================= */
I.bmplus='<path d="M19 21L12 16L5 21V5C5 3.9 5.9 3 7 3H17C18.1 3 19 3.9 19 5V21Z"/><path d="M12 7V13M9 10H15"/>';
S.czFav=lsGet('sp-czfav',{})||{};S.czName=lsGet('sp-czname',{})||{};
const czLabel=(id,k)=>S.czName[id+'|'+k]||XS[k].l;
const czFavs=id=>{if(!S.czFav[id]){S.czFav[id]=V[id]?czFams(id).flatMap(f=>f.L).filter(x=>x.st!=='nd').sort((p,q)=>CZ_R[p.st]-CZ_R[q.st]).slice(0,2).map(x=>x.k):[];}return S.czFav[id];};
const czIsFav=(id,k)=>czFavs(id).includes(k);
function czActs(id,k){const f=czIsFav(id,k),n=esc(czLabel(id,k));
  return `<span class="cz-act"><button class="btn btn-ghost btn-icon" data-czedit="${id}|${k}" title="Modifier le capteur" aria-label="Modifier le capteur ${n}">${ic('edit',20)}</button><button class="btn btn-ghost btn-icon cz-bm ${f?'on':''}" data-czfav="${id}|${k}" aria-pressed="${f}" title="${f?'Retirer des favoris':'Ajouter aux favoris'}" aria-label="${f?'Retirer':'Ajouter'} ${n} ${f?'des':'aux'} favoris">${ic(f?'bookmark':'bmplus',22)}</button></span>`;}
function czEditOpen(id,k){let h=document.getElementById('czdlg');if(!h){h=document.createElement('div');h.id='czdlg';document.body.appendChild(h);}
  h.innerHTML=`<div class="pb-dim" data-czclose></div><div class="czd" role="dialog" aria-modal="true" aria-labelledby="czdt"><h2 id="czdt">Modifier le capteur</h2>
    <label class="czd-f"><span>Nom affiché</span><input id="czdn" type="text" value="${esc(czLabel(id,k))}" autocomplete="off"></label>
    <p class="czd-n">Nom d’origine : ${esc(XS[k].l)} · famille ${esc(czFamOf(k))}</p>
    <div class="czd-a"><button class="btn btn-out pb-btn" data-czclose>Annuler</button><button class="btn btn-pri pb-btn" data-czsave="${id}|${k}">Enregistrer</button></div></div>`;
  const i=document.getElementById('czdn');i.focus();i.select();}
function czEditClose(){const h=document.getElementById('czdlg');if(h)h.innerHTML='';}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target;if(!t)return;let x;
  if(x=t.closest('[data-czfav]')){e.stopPropagation();const [id,k]=x.dataset.czfav.split('|'),L=czFavs(id),on=L.includes(k);S.czFav[id]=on?L.filter(y=>y!==k):[...L,k];lsSet('sp-czfav',S.czFav);S.cz.keep=true;render();toast(`${czLabel(id,k)} ${on?'retiré des':'ajouté aux'} favoris`);const b=document.querySelector(`[data-czfav="${id}|${k}"]`);if(b)b.focus({preventScroll:true});return;}
  if(x=t.closest('[data-czedit]')){e.stopPropagation();const [id,k]=x.dataset.czedit.split('|');czEditOpen(id,k);return;}
  if(t.closest('[data-czclose]')){czEditClose();return;}
  if(x=t.closest('[data-czsave]')){const [id,k]=x.dataset.czsave.split('|'),v=(document.getElementById('czdn').value||'').trim();if(v&&v!==XS[k].l)S.czName[id+'|'+k]=v;else delete S.czName[id+'|'+k];lsSet('sp-czname',S.czName);czEditClose();S.cz.keep=true;render();toast('Capteur modifié');return;}
},true);
document.addEventListener('keydown',e=>{const h=document.getElementById('czdlg');if(!h||!h.innerHTML)return;if(e.key==='Escape'){czEditClose();}else if(e.key==='Enter'&&e.target.id==='czdn'){e.preventDefault();const s=h.querySelector('[data-czsave]');if(s)s.click();}});

/* ======================= PROD : « Configuration de l'équipement » (comme l'app actuelle) : ID, nom, profil, supprimer ======================= */
S.czProf=lsGet('sp-czprof',{})||{};S.czDel=lsGet('sp-czdel',{})||{};
const CZ_PROFILES=['Profile 1','Profile 2','Profile 3'];
function czUid(id,k){const s=seedOf(id+'|'+k);let h='';for(let i=0;h.length<32;i++)h+=Math.floor(hsh(i+1,s)*16).toString(16);return `${h.slice(0,8)}-${h.slice(8,12)}-4${h.slice(13,16)}-${'89ab'[Math.floor(hsh(99,s)*4)]}${h.slice(17,20)}-${h.slice(20,32)}`;}
czEditOpen=function(id,k){let h=document.getElementById('czdlg');if(!h){h=document.createElement('div');h.id='czdlg';document.body.appendChild(h);}
  const p=S.czProf[id+'|'+k]||CZ_PROFILES[0];
  h.innerHTML=`<div class="pb-dim czd-dim" data-czclose></div><div class="czd czd2" role="dialog" aria-modal="true" aria-labelledby="czdt">
    <div class="czd-h"><h2 id="czdt">Configuration de l’équipement</h2><button class="btn btn-ghost btn-icon" data-czclose title="Fermer" aria-label="Fermer">${ic('x',26)}</button></div>
    <label class="czd-f"><span>ID</span><input type="text" value="${czUid(id,k)}" readonly aria-readonly="true" class="czd-ro"></label>
    <label class="czd-f"><span>Nom</span><input id="czdn" type="text" value="${esc(czLabel(id,k))}" autocomplete="off"></label>
    <label class="czd-f"><span>Profil <b class="czd-req" aria-hidden="true">*</b><span class="sr">(obligatoire)</span></span><select id="czdp" required>${CZ_PROFILES.map(x=>`<option ${x===p?'selected':''}>${x}</option>`).join('')}</select></label>
    <div class="czd-b"><button class="btn czd-del" data-czdel="${id}|${k}">Supprimer le capteur</button><button class="btn btn-out" data-czclose>Annuler</button><button class="btn btn-pri" data-czsave2="${id}|${k}">Sauvegarder</button></div></div>`;
  const i=document.getElementById('czdn');i.focus();i.select();};
document.addEventListener('click',e=>{const t=e.target.closest&&e.target;if(!t)return;let x;
  if(x=t.closest('[data-czsave2]')){e.stopPropagation();const [id,k]=x.dataset.czsave2.split('|'),v=(document.getElementById('czdn').value||'').trim(),p=document.getElementById('czdp').value;
    if(v&&v!==XS[k].l)S.czName[id+'|'+k]=v;else delete S.czName[id+'|'+k];S.czProf[id+'|'+k]=p;lsSet('sp-czname',S.czName);lsSet('sp-czprof',S.czProf);czEditClose();S.cz.keep=true;render();toast('Équipement sauvegardé');return;}
  if(x=t.closest('[data-czdel]')){e.stopPropagation();if(!x.classList.contains('confirm')){x.classList.add('confirm');x.textContent='Confirmer la suppression';return;}
    const [id,k]=x.dataset.czdel.split('|'),n=czLabel(id,k);S.czDel[id+'|'+k]=1;lsSet('sp-czdel',S.czDel);if(S.czFav[id]){S.czFav[id]=S.czFav[id].filter(y=>y!==k);lsSet('sp-czfav',S.czFav);}
    S.cz.keys=S.cz.keys.filter(y=>y!==k);if(!S.cz.keys.length)S.cz.fam=null;czEditClose();S.cz.keep=true;render();toast(`${n} supprimé`);return;}
},true);
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='czdn'){const s=document.querySelector('[data-czsave2]');if(s){e.preventDefault();e.stopPropagation();s.click();}}},true);

/* ======================= PROD : courbes dans un panneau qui arrive par la droite, agrandissable ======================= */
I.maxi='<path d="M15 3H21V9M9 21H3V15M21 3L14 10M3 21L10 14"/>';I.mini='<path d="M4 14H10V20M20 10H14V4M14 10L21 3M3 21L10 14"/>';
S.cz.wide=false;S.cz._was=false;
const czJoin=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' et '+a[a.length-1];
function czSplit(b){const id=b.id,open=!!(S.cz.fam&&S.cz.keys.length),anim=open&&!S.cz._was;S.cz._was=open;if(!open)S.cz.wide=false;
  const off=czOff(id),names=czJoin(S.cz.keys.map(k=>esc(czLabel(id,k))));
  const side=open?`<aside class="cz-side ${anim?'anim':''}" aria-label="Courbes : ${names}"><div class="cz-sh"><div class="cz-st"><h3 title="${names}">${names}</h3><span>${esc(S.cz.fam)} · ${esc(b.name)}</span></div>
      <button class="btn btn-out btn-icon" data-czwide aria-pressed="${S.cz.wide}" title="${S.cz.wide?'Réduire le panneau':'Agrandir le panneau'}" aria-label="${S.cz.wide?'Réduire le panneau':'Agrandir le panneau'}">${ic(S.cz.wide?'mini':'maxi',22)}</button>
      <button class="btn btn-ghost btn-icon" data-czshut title="Fermer les courbes" aria-label="Fermer les courbes">${ic('x',24)}</button></div>
    <div id="explorer" class="cz-cv ${off?'cz-off':''}" data-boat="${id}">${czPanel(id)}</div></aside>`:'';
  return `<div class="cz-split ${open?'open':''} ${S.cz.wide?'wide':''}"><div class="pb-body cz-list" id="pbbody">${czCap(b)}</div>${side}</div>`;}
function czShut(){const k=S.cz.keys[0];S.cz.keys=[];S.cz.fam=null;S.cz.wide=false;S.ex.z=null;hideTip();S.cz.keep=true;render();const r=k&&document.querySelector(`[data-czk="${k}"]`);if(r)r.focus({preventScroll:true});}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target;if(!t)return;
  if(t.closest('[data-czwide]')){e.stopPropagation();S.cz.wide=!S.cz.wide;S.cz.keep=true;render();const w=document.querySelector('[data-czwide]');if(w)w.focus({preventScroll:true});return;}
  if(t.closest('[data-czshut]')){e.stopPropagation();czShut();return;}
},true);
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||route()!=='bateaux'||!S.cz.keys.length||S.pb.view!=='cap')return;const d=document.getElementById('czdlg');if(d&&d.innerHTML)return;if(S.cz.wide){S.cz.wide=false;S.cz.keep=true;render();}else czShut();});
{const r2=render;render=function(){if(!(route()==='bateaux'&&S.pb.view==='cap'))S.cz._was=false;return r2.apply(this,arguments);};}

document.body.dataset.layout=S.layout;renderTop();render();fbBtn();tourBoot();


/* Pastille d'une carte du parc : ouvre les capteurs du bateau sur la courbe de ce capteur */
function goSensorChart(id,k){const t=sensorTarget(k);goTo('capteurs',()=>{S.capBoat=id;S.dev=null;if(t.fam){S.ex.grp=t.fam;S.ex.show=[t.x];S.ex.mode='cartes';S.ex.z=null;}},()=>document.getElementById('explorer')||document.getElementById('fam-'+t.fam));}
document.addEventListener('click',e=>{const g=e.target.closest('[data-gosen]');if(!g)return;e.preventDefault();e.stopPropagation();if(typeof hideTip==='function')hideTip();const [id,k]=g.dataset.gosen.split('|');goSensorChart(id,k);},true);
document.addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const g=e.target.closest&&e.target.closest('[data-gosen]');if(!g)return;e.preventDefault();const [id,k]=g.dataset.gosen.split('|');goSensorChart(id,k);});

/* Page Capteurs : vue en cartes ou en liste (choix mémorisé) */
document.addEventListener('click',e=>{const b=e.target.closest('[data-cview2]');if(!b)return;S.cview=b.dataset.cview2;try{localStorage.setItem('sp-cview',S.cview)}catch(_){}render();});


/* ======================= PROD : les courbes remplissent tout le panneau (largeur et hauteur), surtout en mode agrandi ======================= */
function czSideEx(){const el=document.getElementById('explorer');return el&&el.closest('.cz-side')?el:null;}
{const m0=exMeasure;exMeasure=function(cards){const el=czSideEx();if(!el||!el.clientWidth)return m0.apply(this,arguments);
  let w=el.clientWidth;if(cards&&w>=760&&S.ex.show.length>1)w=(w-14)/2;w-=36;XW=Math.max(300,Math.min(2400,Math.round(w)));XL=XW<480?40:50;};}
function czH(one){const el=czSideEx(),H=el?el.clientHeight:0;if(!H)return one?300:240;
  if(one)return Math.max(300,H-250);
  const n=S.ex.show.length,cols=n>1&&el.clientWidth>=760?2:1,rows=Math.ceil(n/cols);
  return Math.max(220,Math.round((H-140)/rows)-150);}
{const r3=render;render=function(){const out=r3.apply(this,arguments);if(czSideEx())renderExplorer();return out;};}
{let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{if(czSideEx())renderExplorer();},150);});}

/* ======================= PROD : page Insights (tous les bateaux équipés, une carte par bateau) + DA de la maquette ======================= */
I.help='<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5C9.5 8.1 10.6 7 12 7S14.5 8.1 14.5 9.5C14.5 11 12 11.4 12 13.2"/><circle cx="12" cy="16.8" r=".6" fill="currentColor"/>';
/* menu : Insights sous le tableau de bord, Aide en bas */
{const i=NAV.findIndex(n=>n.h==='dashboard');NAV.splice(i+1,0,{h:'capteurs',l:'Insights',i:'pulse',cnt:()=>insBoats().filter(b=>insW(b.id)!=='ok').length});
 const m=NAV.find(n=>n.h==='messages');if(m)m.l='Message';
 const s=NAV.find(n=>n.h==='stock');if(s){s.l='Déclaration';s.cnt=()=>3;}
 NAV.push({h:'aide',l:'Aide',i:'help'});
 PROD_OK.push('capteurs');}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('.nav a[href="#aide"]');if(a){e.preventDefault();e.stopPropagation();toast('Aide (démo)');}},true);

/* logos de marque : formes simples en attendant les vrais fichiers */
const INS_LOGO={
  chev:'<path d="M2 7H13L17 12L13 17H2L6 12Z" opacity=".9"/><path d="M11 9.5H22L19 12L22 14.5H11L13 12Z"/>',
  star:'<path d="M12 1L13.6 10.4L23 12L13.6 13.6L12 23L10.4 13.6L1 12L10.4 10.4Z"/><path d="M5 5L12 10.5L19 5L13.5 12L19 19L12 13.5L5 19L10.5 12Z" opacity=".55"/>',
  sail:'<path d="M12 2C7 6 6 14 9 22H11C9.5 15 10 8 12 2Z"/><path d="M13 3C16 7 17 13 15 21H13.2C14.6 14 14.4 8 13 3Z" opacity=".7"/><path d="M15.5 5C18.5 9 19 14 17.6 19H16.2C17.2 14 17 10 15.5 5Z" opacity=".5"/>',
  wave:'<path d="M15 2C9 2 7 6 9.5 9.5C11.5 12.3 14.5 13 13.5 16.5C12.8 19 9.5 19.5 7 18.5C8.5 21.5 15 23 17.5 18.5C19.8 14.3 15.5 11.5 13 9C11.2 7.2 12 4.2 15 2Z"/>',
  bars:'<path d="M2 4H7L10 20H5Z"/><path d="M9 4H14L17 20H12Z"/><path d="M16 4H21L19 13Z"/>'};
const insLogoK=b=>{const m=(b.model||'').toLowerCase();return /lagoon/.test(m)?'sail':/prestige/.test(m)?'wave':/sun odyssey|merry fisher|cap camarat|leader|nc /.test(m+' ')?'star':/first|oceanis|antares|flyer|trawler|turismo/.test(m)?'chev':'bars';};
const insLogo=b=>`<svg class="ins-lg" viewBox="0 0 24 24" aria-hidden="true">${INS_LOGO[insLogoK(b)]}</svg>`;

/* données */
S.ins=Object.assign({f:'all',sort:'grav',cmp:''},lsGet('sp-ins',{}));
const insBoats=()=>S.boats.filter(b=>V[b.id]);
const insSens=id=>czFams(id).flatMap(f=>f.L).sort((p,q)=>CZ_R[p.st]-CZ_R[q.st]);
const insW=id=>{const L=insSens(id);return L.some(x=>x.st==='al')?'al':L.some(x=>x.st==='wa')?'wa':'ok';};
const INS_F=[['all','Tous'],['al','Alerte'],['wa','À surveiller'],['ok','OK'],['sea','En navigation']];
const insIn=(b,f)=>f==='all'||(f==='sea'?atSea(b.id):insW(b.id)===f);
function insCmpKeys(){const B=insBoats(),seen=new Set();CZ_FAM.forEach(([n,ks])=>ks.forEach(k=>{if(B.some(b=>czHas(b.id,k)))seen.add(k);}));return [...seen];}

function insCard(b){const id=b.id,L=insSens(id),ck=S.ins.cmp&&czHas(id,S.ins.cmp)?S.ins.cmp:'';
  const list=ck?[L.find(x=>x.k===ck),...L.filter(x=>x.k!==ck)]:L,shown=list.slice(0,5),more=list.length-shown.length;
  const dot=x=>{const n=czLabel(id,x.k),v=czVal(x.k,x.v),s=CZ_ST[x.st]?CZ_ST[x.st][0]:'';return `<button class="ins-k is-${x.st} ${x.k===ck?'is-cmp':''}" data-insk="${id}|${x.k}" title="${esc(n)} : ${esc(v)} · ${s}" aria-label="${esc(n)} : ${esc(v)}, ${s}"><span>${ic(CZ_IC[x.k]||'pulse',20)}</span></button>`;};
  const cv=ck?L.find(x=>x.k===ck):null;
  return `<article class="ins-c" data-insb="${id}">
    <div class="ins-h">${insLogo(b)}<button class="ins-n" data-insb="${id}">${esc(b.name)}</button></div>
    <div class="ins-o">${ic('user',18)}<span>${esc(b.owner||'Aucun client')}</span></div>
    ${cv?`<p class="ins-cv">${esc(czLabel(id,ck))} : <b>${czVal(ck,cv.v)}</b> · ${CZ_ST[cv.st][0]}</p>`:''}
    <div class="ins-s">${shown.map(dot).join('')}${more>0?`<span class="ins-more" title="${more} autres capteurs" aria-label="${more} autres capteurs">+${more}</span>`:''}</div></article>`;}

vCapteurs=function(){const B=insBoats(),f=S.ins.f;
  let R=B.filter(b=>insIn(b,f));
  const pb=b=>insSens(b.id).filter(x=>x.st==='al'||x.st==='wa').length,ck=S.ins.cmp;
  if(S.ins.sort==='nom')R.sort((p,q)=>p.name.localeCompare(q.name,'fr'));
  else R.sort((p,q)=>{if(ck){const a=(insSens(p.id).find(x=>x.k===ck)||{st:'nd'}).st,c=(insSens(q.id).find(x=>x.k===ck)||{st:'nd'}).st;if(a!==c)return CZ_R[a]-CZ_R[c];}
    return CZ_R[insW(p.id)]-CZ_R[insW(q.id)]||pb(q)-pb(p)||p.name.localeCompare(q.name,'fr');});
  const pills=INS_F.map(([k,l])=>{const n=B.filter(b=>insIn(b,k)).length;return `<button class="ins-p ${f===k?'on':''}" data-insf="${k}" aria-pressed="${f===k}">${l} · ${n}</button>`;}).join('');
  const opts=insCmpKeys().map(k=>`<option value="${k}" ${ck===k?'selected':''}>${esc(XS[k].l)}</option>`).join('');
  return `<div class="ins">
    <div class="ins-top"><h1 class="ins-t">Insights</h1>${infoBtn()}</div>
    <div class="ins-bar"><div class="ins-f" role="group" aria-label="Filtrer les bateaux">${pills}</div>
      <div class="ins-sel"><label class="ins-dd"><span class="sr">Trier</span><select data-inssort><option value="grav" ${S.ins.sort==='grav'?'selected':''}>Trier : gravité</option><option value="nom" ${S.ins.sort==='nom'?'selected':''}>Trier : nom</option></select>${ic('chevdown',20)}</label>
      <label class="ins-dd ins-dd2"><span class="sr">Comparer un capteur sur le parc</span><select data-inscmp><option value="">Comparer un capteur sur le parc</option>${opts}</select>${ic('chevdown',20)}</label></div></div>
    ${R.length?`<div class="ins-g">${R.map(insCard).join('')}</div>`:`<p class="ins-empty">Aucun bateau dans ce filtre.</p>`}</div>`;};

/* actions */
const insSave=()=>lsSet('sp-ins',S.ins);
function insOpen(id,k){S.pb.sel=id;S.pb.view='cap';S.pb.drawer=false;S.cz.fam=k?czFamOf(k):null;S.cz.keys=k?[k]:[];S.cz.scroll=!!k;S.cz.offPer=null;S.ex.z=null;S.ex.per='7j';S.ex.mode='cartes';location.hash='#bateaux';}
document.addEventListener('click',e=>{if(route()!=='capteurs')return;const t=e.target.closest&&e.target;if(!t)return;let x;
  if(x=t.closest('[data-insf]')){S.ins.f=x.dataset.insf;insSave();render();const b=document.querySelector(`[data-insf="${S.ins.f}"]`);if(b)b.focus();return;}
  if(x=t.closest('[data-insk]')){e.stopPropagation();const [id,k]=x.dataset.insk.split('|');insOpen(id,k);return;}
  if(x=t.closest('[data-insb]')){e.stopPropagation();insOpen(x.dataset.insb);return;}
},true);
document.addEventListener('change',e=>{if(route()!=='capteurs')return;const t=e.target;
  if(t.matches('[data-inssort]')){S.ins.sort=t.value;insSave();render();}
  else if(t.matches('[data-inscmp]')){S.ins.cmp=t.value;insSave();render();const s=document.querySelector('[data-inscmp]');if(s)s.focus();}},true);

/* plus de barre de recherche en haut : le bouton du prototype passe à côté du logo */
tbBtn=function(){document.querySelectorAll('.pgbar [data-tbtog], .mobbar [data-tbtog]').forEach(b=>b.remove());const l=document.querySelector('.side > .logo');if(l&&!l.querySelector('[data-tbtog]')){const b=document.createElement('button');b.className='tbtog';b.type='button';b.dataset.tbtog='';l.appendChild(b);}tbApply();};
tbBtn();
pFit=function(){const v=document.getElementById('view');if(!v)return;const h=v.clientHeight;if(h>200)document.documentElement.style.setProperty('--ph',h+'px');};
renderNav();
/* Insights → tous les bateaux équipés s'ouvrent en grand, et la flèche retour ramène à Insights */
{const vb2=vBateaux;vBateaux=function(){const id=S.pb.sel;if(id&&S.pb.view==='cap'&&V[id]&&!pbBoat(id)&&boat(id)){S.pb.big=true;return pbBig(boat(id));}return vb2.apply(this,arguments);};}
{const io=insOpen;insOpen=function(){S.pbFrom='capteurs';return io.apply(this,arguments);};}
window.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.pb-big [data-pbback]');if(b&&S.pbFrom==='capteurs'&&route()==='bateaux'){e.preventDefault();e.stopPropagation();S.pbFrom=null;S.pb.sel=null;S.pb.view='apercu';S.cz.keys=[];S.cz.fam=null;location.hash='#capteurs';return;}
  if(e.target.closest&&e.target.closest('.nav a'))S.pbFrom=null;},true);
{const r4=render;render=function(){const o=r4.apply(this,arguments);if(S.pbFrom==='capteurs'){const b=document.querySelector('.pb-big [data-pbback]');if(b){b.title='Retour à Insights';b.setAttribute('aria-label','Retour à Insights');}}return o;};}
/* bateau d'Insights sans fiche dans « Mes bateaux » : pas de bouton « Voir la fiche bateau » */
{const r5=render;render=function(){const o=r5.apply(this,arguments);if(route()==='bateaux'&&S.pb.view==='cap'&&S.pb.sel&&!pbBoat(S.pb.sel))document.querySelectorAll('.pb-big .pbg-h button, .pb-big .pbg-h a').forEach(b=>{if(b.textContent.includes('Voir la fiche'))b.remove();});return o;};}

/* ======================= PROD : Insights exactement comme la maquette (pictos, capteurs clés, noms, menu) ======================= */
I.insbat='<rect x="2.5" y="7" width="17" height="10" rx="2"/><path d="M21.5 10.5V13.5"/><path d="M11 9.5V12.6"/><circle cx="11" cy="14.6" r=".4" fill="currentColor"/><path d="M7.6 9.5C6.6 10.9 6.6 13.1 7.6 14.5M14.4 9.5C15.4 10.9 15.4 13.1 14.4 14.5"/>';
I.insplug='<path d="M9 3V7.5M15 3V7.5"/><path d="M6.5 7.5H17.5V11C17.5 14 15 16.5 12 16.5S6.5 14 6.5 11V7.5Z"/><path d="M12 16.5V21"/>';
I.inssig='<circle cx="5" cy="19" r=".6" fill="currentColor"/><path d="M9 19V16M13 19V12.5M17 19V9M21 19V5.5"/>';
const INS_IC={batt:'insbat',battM:'insbat',hubB:'insbat',quai:'insplug',sig:'inssig',cale:'waves',hum:'droplet',eau:'droplet',noires:'droplet',pres:'gauge',eh:'gauge'};
const INS_KEY=['batt','quai','cale','hum','sig'];
const INS_OWN={'Princess 2':'Sophie Lambert','Ulysse':'Marc Guérin','Brise':'Claire Dubois','Fastkiti':'Nathalie Fabre','Test Boat':'Jean Morel','Farniente':'Pierre Lemoine','Fleur de Sel':'Hugo Bernard','Goéland':'Isabelle Roux','Hirondelle':'Thomas Garnier','Marée Haute':'Camille Petit','Mate (Simulation 22)':'Compte démo','Nausicaa':'Laurent Chevalier'};
insCard=function(b){const id=b.id,L=insSens(id),ck=S.ins.cmp&&czHas(id,S.ins.cmp)?S.ins.cmp:'';
  const bad=L.filter(x=>x.st==='al'||x.st==='wa'),pick=[];
  if(ck)pick.push(L.find(x=>x.k===ck));
  bad.forEach(x=>{if(!pick.includes(x))pick.push(x);});
  INS_KEY.forEach(k=>{const x=L.find(y=>y.k===k);if(x&&!pick.includes(x))pick.push(x);});
  L.forEach(x=>{if(!pick.includes(x))pick.push(x);});
  const shown=pick.slice(0,5),more=L.length-shown.length;
  const dot=x=>{const n=czLabel(id,x.k),v=czVal(x.k,x.v),s=CZ_ST[x.st]?CZ_ST[x.st][0]:'';return `<button class="ins-k is-${x.st} ${x.k===ck?'is-cmp':''}" data-insk="${id}|${x.k}" title="${esc(n)} : ${esc(v)} · ${s}" aria-label="${esc(n)} : ${esc(v)}, ${s}"><span>${ic(INS_IC[x.k]||CZ_IC[x.k]||'pulse',20)}</span></button>`;};
  const cv=ck?L.find(x=>x.k===ck):null;
  return `<article class="ins-c" data-insb="${id}">
    <div class="ins-h">${insLogo(b)}<button class="ins-n" data-insb="${id}">${esc(b.name)}</button></div>
    <div class="ins-o">${ic('user',18)}<span>${esc(INS_OWN[b.name]||b.owner||'Aucun client')}</span></div>
    ${cv?`<p class="ins-cv">${esc(czLabel(id,ck))} : <b>${czVal(ck,cv.v)}</b> · ${CZ_ST[cv.st][0]}</p>`:''}
    <div class="ins-s">${shown.map(dot).join('')}${more>0?`<span class="ins-more" title="${more} autres capteurs" aria-label="${more} autres capteurs">+${more}</span>`:''}</div></article>`;};
/* menu : notifications « 99+ », Insights compte les alertes du parc, utilisateur Killian H. */
{const n=NAV.find(x=>x.h==='notifications');if(n)n.cnt=()=>'99+';const i=NAV.find(x=>x.h==='capteurs');if(i)i.cnt=()=>insBoats().reduce((a,b)=>a+insSens(b.id).filter(x=>x.st==='al'||x.st==='wa').length,0);}
{const rn2=renderNav;renderNav=function(){rn2.apply(this,arguments);const b=document.querySelector('#me .pme b');if(b)b.textContent='Killian H.';};}
renderNav();

/* ======================= PROD v58 : repartir du design system Figma (Navigation, Chips, Dropdown, DataCard/Insights, Insights/SensorStatus) ======================= */
const DSA='assets/ins/';
const dsImg=(n,w,h,alt='')=>`<img src="${DSA}${n}.svg" width="${w}" height="${h||w}" alt="${alt}"${alt?'':' aria-hidden="true"'}>`;
const DS_NAV={dashboard:'nav-dashboard',capteurs:'nav-insights',bateaux:'nav-bateaux',clients:'nav-clients',messages:'nav-message',fleet:'nav-fleet',notifications:'nav-notifications',stock:'nav-stock',historique:'nav-historique',partage:'nav-partage',services:'nav-services',parametres:'nav-parametres',aide:'nav-aide'};
/* Navigation : logo, trois sections, profil et bouton replier */
renderNav=function(){const side=document.getElementById('side');if(!side)return;side.classList.add('dsn');
  const r=route();let html='',open=false;
  NAV.forEach(n=>{if(n.sec){html+=`${open?'</div>':''}<div class="dsn-sec"><p class="dsn-h">${n.sec}</p>`;open=true;return;}
    const c=n.cnt?n.cnt():0,on=r===n.h||(r==='bilan'&&n.h==='dashboard')||(r==='bateaux'&&n.h==='capteurs'&&S.pbFrom==='capteurs'),on2=on&&!(n.h==='bateaux'&&S.pbFrom==='capteurs');
    html+=`<a href="#${n.h}" class="dsn-i ${on2?'on':''}" ${on2?'aria-current="page"':''}>${dsImg(DS_NAV[n.h]||'nav-dashboard',20)}<span class="dsn-l">${n.l}</span>${c?`<span class="dsn-b">${c}</span>`:''}</a>`;});
  html+=open?'</div>':'';
  side.innerHTML=`<div class="dsn-logo"><span class="dsn-lg" role="img" aria-label="Pro.seanapps"><span class="dsn-pro">Pro.</span>${dsImg('logo-seanapps',68.2,13.8)}</span></div>
    <nav class="dsn-c" id="nav" aria-label="Menu principal">${html}</nav>
    <div class="dsn-f" id="me"><button class="dsn-p" type="button" data-pdtoast="Compte (démo)">${dsImg('nav-user',20)}<span>Killian H.</span></button><button class="dsn-col" type="button" data-pdtoast="Replier le menu (démo)" title="Replier le menu" aria-label="Replier le menu">${dsImg('arrow-left-to-line',16)}</button></div>`;
  if(typeof tbBtn==='function')tbBtn();};
tbBtn=function(){const l=document.querySelector('.dsn-logo');if(l&&!l.querySelector('[data-tbtog]')){const b=document.createElement('button');b.className='tbtog';b.type='button';b.dataset.tbtog='';l.appendChild(b);}if(typeof tbApply==='function')tbApply();};

/* Logos de marque : fichiers du design system */
const DS_BRAND=b=>{const m=(b.model||'').toLowerCase(),n=b.name;
  if(/princess 2|marée haute|princess 1/i.test(n))return 'prestige';
  if(/lagoon/.test(m))return 'lagoon';if(/prestige/.test(m))return 'prestige';if(/excess|nc 1095/.test(m))return 'excess';
  if(/sun odyssey|merry fisher|cap camarat|leader/.test(m))return 'jeanneau';if(/flyer|first 27|swift/.test(m))return 'fourwinns';
  if(/first|oceanis|antares|gran turismo/.test(m))return 'beneteau';return 'wellcraft';};
const dsLogo=b=>dsImg('logo-'+DS_BRAND(b),32);

/* Rond capteur (Insights/SensorStatus) : icône du design system, anneau d'état, infobulle au survol */
const DS_SIC={batt:'s-batt',battM:'s-batt',hubB:'s-batt',quai:'s-quai',cale:'s-cale',hum:'s-hum',eau:'s-hum',noires:'s-hum',sig:'s-sig',carb:'s-carb',pres:'s-carb',eh:'s-carb'};
const DS_TXT={al:'Alerte',wa:'À surveiller',ok:'OK',nd:'Sans donnée'};
insCard=function(b){const id=b.id,L=insSens(id),ck=S.ins.cmp&&czHas(id,S.ins.cmp)?S.ins.cmp:'';
  const pick=[];if(ck)pick.push(L.find(x=>x.k===ck));
  L.filter(x=>x.st==='al'||x.st==='wa').forEach(x=>{if(!pick.includes(x))pick.push(x);});
  INS_KEY.forEach(k=>{const x=L.find(y=>y.k===k);if(x&&!pick.includes(x))pick.push(x);});
  L.forEach(x=>{if(!pick.includes(x))pick.push(x);});
  const shown=pick.slice(0,5),more=L.length-shown.length;
  const dot=(x,i)=>{const n=czLabel(id,x.k),v=czVal(x.k,x.v),s=DS_TXT[x.st]||'',l1=x.st==='ok'?`OK · ${v}`:`${s} · ${v}`,l2=`${b.name} · ${n}`;
    return `<button class="dss ${'is-'+x.st}" style="z-index:${6-i}" data-insk="${id}|${x.k}" aria-label="${esc(n)} : ${esc(v)}, ${s}" data-dstip="${esc(l1)}|${esc(l2)}">${dsImg(DS_SIC[x.k]||'s-sig',18)}</button>`;};
  const cv=ck?L.find(x=>x.k===ck):null;
  return `<article class="dsc" data-insb="${id}">
    <div class="dsc-h">${dsLogo(b)}<button class="dsc-n" data-insb="${id}">${esc(b.name)}</button></div>
    <div class="dsc-d"></div>
    <div class="dsc-o">${dsImg('user',16)}<span>${esc(INS_OWN[b.name]||b.owner||'Aucun client')}</span></div>
    ${cv?`<p class="dsc-cv">${esc(czLabel(id,ck))} : <b>${czVal(ck,cv.v)}</b></p>`:''}
    <div class="dsc-s">${shown.map(dot).join('')}${more>0?`<span class="dsm" style="z-index:0" aria-label="${more} autres capteurs">+${more}</span>`:''}</div></article>`;};

/* Page Insights : titre, filtres (Chips), menus (Dropdown), grille */
vCapteurs=function(){const B=insBoats(),f=S.ins.f;let R=B.filter(b=>insIn(b,f));
  const pb=b=>insSens(b.id).filter(x=>x.st==='al'||x.st==='wa').length,ck=S.ins.cmp;
  if(S.ins.sort==='nom')R.sort((p,q)=>p.name.localeCompare(q.name,'fr'));
  else R.sort((p,q)=>{if(ck){const a=(insSens(p.id).find(x=>x.k===ck)||{st:'nd'}).st,c=(insSens(q.id).find(x=>x.k===ck)||{st:'nd'}).st;if(a!==c)return CZ_R[a]-CZ_R[c];}
    return CZ_R[insW(p.id)]-CZ_R[insW(q.id)]||pb(q)-pb(p)||p.name.localeCompare(q.name,'fr');});
  const chips=INS_F.map(([k,l])=>{const n=B.filter(b=>insIn(b,k)).length;return `<button class="dsch ${f===k?'on':''}" data-insf="${k}" aria-pressed="${f===k}">${l} · ${n}</button>`;}).join('');
  const opts=insCmpKeys().map(k=>`<option value="${k}" ${ck===k?'selected':''}>${esc(XS[k].l)}</option>`).join('');
  return `<div class="dsp">
    <div class="dsp-t"><h1 class="dsp-h">Insights</h1><button class="dsp-i" data-info title="Guide des capteurs" aria-label="Guide des capteurs">${dsImg('info-page',20)}</button></div>
    <div class="dsf"><div class="dsf-s" role="group" aria-label="Filtrer les bateaux">${chips}</div>
      <div class="dsf-m"><label class="dsd" style="width:200px"><span class="sr">Trier</span><select data-inssort><option value="grav" ${S.ins.sort==='grav'?'selected':''}>Trier : gravité</option><option value="nom" ${S.ins.sort==='nom'?'selected':''}>Trier : nom</option></select>${dsImg('chevron-down',16)}</label>
      <label class="dsd" style="width:300px"><span class="sr">Comparer un capteur sur le parc</span><select data-inscmp class="${ck?'set':''}"><option value="">Comparer un capteur sur le parc</option>${opts}</select>${dsImg('chevron-down',16)}</label></div></div>
    ${R.length?`<div class="dsg">${R.map(insCard).join('')}</div>`:`<p class="dsg-e">Aucun bateau dans ce filtre.</p>`}</div>`;};

/* Infobulle (Tooltip de la Library) : au-dessus du rond, jamais dessus, 150 ms */
{let tt=null,tm=null;const show=el=>{const [a,b]=(el.dataset.dstip||'').split('|');if(!tt){tt=document.createElement('div');tt.className='dstt';tt.setAttribute('role','tooltip');document.body.appendChild(tt);}
  tt.innerHTML=`<div class="dstt-b"><p>${a}</p><p>${b}</p></div><img class="dstt-p" src="${DSA}pointer.svg" width="16" height="8" alt="" aria-hidden="true">`;
  const r=el.getBoundingClientRect(),z=parseFloat(document.body.style.zoom)||1;tt.style.left=(r.left/z+1.5)+'px';tt.style.top=(r.top/z-8)+'px';tt.classList.add('on');};
 const hide=()=>{clearTimeout(tm);if(tt)tt.classList.remove('on');};
 document.addEventListener('mouseover',e=>{const el=e.target.closest&&e.target.closest('[data-dstip]');if(!el)return;clearTimeout(tm);tm=setTimeout(()=>show(el),150);});
 document.addEventListener('mouseout',e=>{const el=e.target.closest&&e.target.closest('[data-dstip]');if(el&&!el.contains(e.relatedTarget))hide();});
 document.addEventListener('focusin',e=>{const el=e.target.closest&&e.target.closest('[data-dstip]');if(el)show(el);else hide();});
 addEventListener('hashchange',hide);addEventListener('scroll',hide,true);}
renderNav();
/* espace Prod 2 dans le sélecteur de phase */
{const rt2=renderTop;renderTop=function(){rt2.apply(this,arguments);const s=document.querySelector('#topbar .phase');if(s&&!s.querySelector('[data-prod2]'))s.insertAdjacentHTML('beforeend',`<a href="${verBase()}prod2/index.html" data-prod2 title="Écran Insights repris du design system Figma">Prod 2</a>`);};if(typeof renderTop==='function')renderTop();}

/* ======================= PROD : la page Insights devient l’écran Prod 2 (maquette Figma, données de la maquette) ======================= */
/* ---------- capteurs : icône, nom, valeur quand tout va bien ---------- */
const P2S={batt:['s-batt','Batterie service','OK · 12,8 V','Batterie'],quai:['s-quai','Prise de quai','Branché · 230 V','Prise de quai'],cale:['s-cale','Pompe de cale','Cale sèche','Cale'],
  hum:['s-hum','Humidité cabine','OK · 54 %','Humidité'],sig:['s-sig','Connexion boîtier','Connecté','Connexion'],carb:['s-carb','Carburant','OK · 64 %','Carburant'],noires:['s-noires','Eaux noires','OK · 30 %','Eaux noires']};
const P2K=['batt','quai','cale','hum','sig'];
const P2T={al:'Alerte',wa:'À surveiller',ok:'OK'};
const P2R={al:0,wa:1,ok:2};

/* ---------- 46 bateaux d'exemple, dans l'ordre de la maquette ---------- */
/* [nom, marque, client, problèmes {capteur:[état, infobulle, valeur courte]}, +N, en navigation, port, à faire] */
const P2P=['Port Olona, Les Sables-d’Olonne','Port des Minimes, La Rochelle','Port de Saint-Gilles-Croix-de-Vie','Port de Pornic','Port-Haliguen, Quiberon','Port du Crouesty'];
const P2RAW=[
 ['Princess 2','prestige','Sophie Lambert',{batt:['al','Batterie faible · 11,6 V : risque de ne pas démarrer','11,6 V'],quai:['al','Débranché · Courant du port coupé : les batteries se vident','Débranché']},2,0,0,'À faire : rebrancher la prise de quai, la batterie se vide.'],
 ['Ulysse','jeanneau','Marc Guérin',{cale:['al','Eau dans la cale · pompe active depuis 2 h','Eau détectée']},3,0,1,'À faire : vérifier la coque, la pompe tourne depuis 2 h.'],
 ['Brise','beneteau','Claire Dubois',{noires:['al','Cuve eaux noires pleine · 95 %','95 %']},4,0,1,'À faire : vidanger la cuve des eaux noires.'],
 ['Fastkiti','fourwinns','Nathalie Fabre',{carb:['wa','Carburant · 22 %','22 %'],sig:['wa','Signal faible · dernière donnée il y a 6 h','Faible']},2,0,2,'À surveiller : prévoir le plein, le signal est faible.'],
 ['Test Boat','beneteau','Jean Morel',{batt:['wa','Batterie à surveiller · 12,1 V','12,1 V']},3,0,2,'À surveiller : la batterie baisse depuis 3 jours.'],
 ['Farniente','lagoon','Pierre Lemoine',{quai:['wa','Débranché depuis hier · batteries à 80 %','Débranché']},4,0,0,'À surveiller : la prise de quai est débranchée depuis hier.'],
 ['Fleur de Sel','jeanneau','Hugo Bernard',{batt:['wa','Batterie à surveiller · 12,2 V','12,2 V']},2,0,3,'À surveiller : la batterie baisse lentement.'],
 ['Goéland','beneteau','Isabelle Roux',{hum:['wa','Humidité élevée · 72 %','72 %']},3,0,1,'À surveiller : aérer la cabine, l’humidité monte.'],
 ['Hirondelle','jeanneau','Thomas Garnier',{hum:['wa','Humidité élevée · 70 %','70 %']},4,0,4,'À surveiller : aérer la cabine, l’humidité monte.'],
 ['Marée Haute','prestige','Camille Petit',{carb:['wa','Carburant · 25 %','25 %']},2,0,1,'À surveiller : prévoir le plein avant la prochaine sortie.'],
 ['Mate (Simulation 22)','beneteau','Compte démo',{carb:['wa','Carburant · 24 %','24 %']},3,0,0,'À surveiller : prévoir le plein avant la prochaine sortie.'],
 ['Nausicaa','excess','Laurent Chevalier',{quai:['wa','Débranché depuis ce matin','Débranché']},4,0,5,'À surveiller : la prise de quai est débranchée depuis ce matin.'],
 ['Princess 1','prestige','Édouard Gatouillat',{hum:['wa','Humidité élevée · 79 %','79 %']},3,0,0,'À surveiller : aérer la cabine, l’humidité monte.'],
 ['Ressac','wellcraft','Margaux Michel',{batt:['wa','Batterie à surveiller · 12,0 V','12,0 V']},2,0,2,'À surveiller : la batterie baisse depuis 2 jours.'],
 ['Tramontane','lagoon','Paul Petit',{sig:['wa','Signal faible · dernière donnée il y a 4 h','Faible']},3,0,3,'À surveiller : le boîtier capte mal.'],
 ['Yole','wellcraft','Florence Bernard',{quai:['wa','Débranché depuis 2 jours','Débranché']},2,0,1,'À surveiller : la prise de quai est débranchée.'],
 ['Xora','excess','Éric David',{hum:['wa','Humidité élevée · 68 %','68 %']},3,0,4,'À surveiller : aérer la cabine.'],
 ['Zéphyr','jeanneau','Julie Moreau',{carb:['wa','Carburant · 28 %','28 %']},2,0,5,'À surveiller : prévoir le plein.'],
];
const P2OK=[['Albatros','beneteau','Lucas Bertrand'],['Alizé','lagoon','Anne Martin'],['Bora','beneteau','Claude Durand'],['Cormoran','fourwinns','Nicolas Simon'],['Dauphin','lagoon','Paul Roux'],['Dune','beneteau','Élise David'],
 ['Écume','fourwinns','François Bernard'],['Embrun','beneteau','Sophie Thomas'],['Gwenn','jeanneau','Chloé Vincent'],['Héol','jeanneau','Manon Dubois'],['Île Verte','prestige','Fabien Lefebvre'],['Iroise','jeanneau','Nathan Simon'],
 ['Jade','jeanneau','Pauline Roux'],['Joséphine','jeanneau','Jules Fournier'],['Kalinda','lagoon','Sarah Thomas'],['Korrigan','excess','Louis Richard'],['Lagon','jeanneau','Alice Laurent'],['Libeccio','beneteau','Marc Michel'],
 ['Mouette','lagoon','Noémie Girard'],['Noroît','fourwinns','Hélène Morel'],['Océane','fourwinns','Victor Leroy'],['Orque','beneteau','Félix Lefebvre'],['Perle','lagoon','Julia Fournier'],['Quiétude','beneteau','Léa Richard'],
 ['Sillage','beneteau','Nina Girard'],['Sirène','beneteau','Théo Faure'],['Vent d’Ouest','beneteau','Adrien Martin'],['Wahoo','prestige','Camille Durand']];
const P2SEA=new Set(['Albatros','Écume','Héol','Kalinda','Noroît','Sillage']);
const P2B=[...P2RAW,...P2OK.map(([n,b,o],i)=>[n,b,o,{},2+(i%3),P2SEA.has(n),i%P2P.length,''])].map(([n,brand,owner,pb,more,sea,port,todo],i)=>{
  const keys=Object.keys(pb),sens=[...keys,...P2K.filter(k=>!keys.includes(k))].slice(0,Math.max(5,keys.length));
  const list=sens.map(k=>pb[k]?{k,st:pb[k][0],tip:pb[k][1],v:pb[k][2]}:{k,st:'ok',tip:P2S[k][2],v:P2S[k][2].replace(/^OK · /,'')});
  const st=keys.some(k=>pb[k][0]==='al')?'al':keys.length?'wa':'ok';
  return {i,n,brand,owner,list,more,sea:!!sea,port:P2P[port],st,todo:todo||'Rien à faire : tout est normal.'};});

S.p2=Object.assign({f:'all',sort:'grav',cmp:''},lsGet('sp-p2',{}));
const p2save=()=>lsSet('sp-p2',S.p2);
const P2F=[['all','Tous'],['al','Alerte'],['wa','À surveiller'],['ok','OK'],['sea','En navigation']];
const p2in=(b,f)=>f==='all'||(f==='sea'?b.sea:b.st===f);
const p2img=(n,w,h,alt='')=>`<img src="assets/ins/${n}.svg" width="${w}" height="${h||w}" alt="${alt}"${alt?'':' aria-hidden="true"'}>`;
const p2id=b=>{const x=S.boats.find(y=>y.name===b.n);return x&&V[x.id]?x.id:null;};
function p2picks(b){const L=b.list.slice();if(S.p2.cmp){const x=L.find(y=>y.k===S.p2.cmp);if(x){L.splice(L.indexOf(x),1);L.unshift(x);}}return L.slice(0,5);}
function p2sensor(b,x,i){const s=P2S[x.k];return `<button class="sen is-${x.st}" style="z-index:${6-i}" data-p2k="${b.i}|${x.k}" data-dstip="${esc(x.tip)}|${esc(b.n)} · ${esc(s[1])}" aria-label="${esc(s[1])} : ${esc(x.tip)}">${p2img(s[0],18)}</button>`;}
function p2apercu(b){const m=k=>{const x=b.list.find(y=>y.k===k);return x?x.v:'—';};
  const meas=[['Batterie',m('batt')],['Prise de quai',m('quai')],['Cale',(b.list.find(y=>y.k==='cale')||{}).st==='al'?'Eau détectée':'Sec'],['Dernier envoi',b.sea?'il y a 2 min':'il y a 4 min']];
  const ini=b.owner.split(' '),short=ini.length>1&&b.owner!=='Compte démo'?`${ini[0][0]}. ${ini.slice(1).join(' ')}`:b.owner,city=b.port.split(', ').pop();
  return `<div class="ap" role="dialog" aria-label="Aperçu de ${esc(b.n)}">
    <div class="ap-h"><span class="ap-dot is-${b.st}" aria-hidden="true"></span><p>${esc(b.n)}</p><span class="ap-badge is-${b.st}">${P2T[b.st]}</span></div>
    <div class="ap-i"><div class="ap-r">${p2img('anchor',16)}<p>${b.sea?'En navigation au large':esc(b.port)}</p></div><div class="ap-r">${p2img('user',16)}<p>${esc(short)} · ${esc(city)} (3 km du bateau)</p></div></div>
    <div class="ap-c"><button class="cta cta-a" data-pdtoast="Appel du client (démo)">06 12 48 77 30</button><button class="cta" data-p2msg>Message</button></div>
    <div class="ap-m">${[0,2].map(r=>`<div class="ap-ml">${meas.slice(r,r+2).map(([l,v])=>`<div class="ap-mm"><p>${l}</p><p>${esc(v)}</p></div>`).join('')}</div>`).join('')}</div>
    <div class="ap-t is-${b.st}">${p2img('info',16)}<p>${esc(b.todo)}</p></div>
    <div class="ap-d"></div>
    <div class="ap-l"><button class="cta" data-p2cap="${b.i}">Voir les capteurs</button><button class="cta" data-p2fiche="${b.i}">Fiche bateau</button></div></div>`;}
function p2card(b){return `<article class="card" data-p2card="${b.i}">
    <div class="card-h" role="button" tabindex="0" aria-expanded="false" title="Aperçu du bateau">${p2img('logo-'+b.brand,32)}<p class="card-n">${esc(b.n)}</p></div>
    <div class="div"></div>
    <div class="card-o">${p2img('user',16)}<p>${esc(b.owner)}</p></div>
    <div class="sens">${p2picks(b).map((x,i)=>p2sensor(b,x,i)).join('')}<span class="more" style="z-index:0" aria-label="${b.more} autres capteurs">+${b.more}</span></div>
    ${p2apercu(b)}</article>`;}
vCapteurs=function(){let L=P2B.filter(b=>p2in(b,S.p2.f));
  if(S.p2.sort==='nom')L.sort((p,q)=>p.n.localeCompare(q.n,'fr'));
  else if(S.p2.cmp)L.sort((p,q)=>{const a=(p.list.find(x=>x.k===S.p2.cmp)||{st:'ok'}).st,c=(q.list.find(x=>x.k===S.p2.cmp)||{st:'ok'}).st;return P2R[a]-P2R[c]||p.i-q.i;});
  const opts=Object.entries(P2S).map(([k,s])=>`<option value="${k}" ${S.p2.cmp===k?'selected':''}>${s[1]}</option>`).join('');
  return `<div class="p2">
  <div class="titre"><h1 class="titre-p">Insights</h1><button class="info" data-info title="Guide des capteurs" aria-label="Guide des capteurs">${p2img('info-page',20)}</button></div>
  <div class="filtres"><div class="statuts" role="group" aria-label="Filtrer les bateaux">${P2F.map(([k,l])=>`<button class="chip ${S.p2.f===k?'on':''}" data-p2f="${k}" aria-pressed="${S.p2.f===k}">${l} · ${P2B.filter(b=>p2in(b,k)).length}</button>`).join('')}</div>
    <div class="menus"><label class="dd" style="width:200px"><span class="sr">Trier</span><select data-p2sort><option value="grav" ${S.p2.sort==='grav'?'selected':''}>Trier : gravité</option><option value="nom" ${S.p2.sort==='nom'?'selected':''}>Trier : nom</option></select>${p2img('chevron-down',16)}</label>
    <label class="dd" style="width:300px"><span class="sr">Comparer un capteur sur le parc</span><select data-p2cmp class="${S.p2.cmp?'set':''}"><option value="">Comparer un capteur sur le parc</option>${opts}</select>${p2img('chevron-down',16)}</label></div></div>
  ${L.length?`<div class="grille">${L.map(p2card).join('')}</div>`:`<p class="vide">Aucun bateau dans ce filtre.</p>`}</div>`;};
{const n=NAV.find(x=>x.h==='capteurs');if(n)n.cnt=()=>14;}

/* actions : filtres, menus, aperçu, ouverture du bateau dans Prod */
function p2open(c,on){document.querySelectorAll('.p2 .card.open').forEach(o=>{if(o!==c){o.classList.remove('open');o.querySelector('.card-h').setAttribute('aria-expanded','false');}});if(!c)return;c.classList.toggle('open',on);c.querySelector('.card-h').setAttribute('aria-expanded',String(on));}
function p2go(i,k){const b=P2B[i],id=p2id(b);if(!id){toast(`${b.n} : pas encore de page capteurs dans Prod`);return;}insOpen(id,k&&czHas(id,k)?k:null);}
document.addEventListener('click',e=>{if(route()!=='capteurs')return;const t=e.target.closest&&e.target;if(!t)return;let x;
  if(x=t.closest('[data-p2f]')){S.p2.f=x.dataset.p2f;p2save();render();const b=document.querySelector(`[data-p2f="${S.p2.f}"]`);if(b)b.focus();return;}
  if(x=t.closest('[data-p2k]')){e.stopPropagation();const [i,k]=x.dataset.p2k.split('|');p2go(+i,k);return;}
  if(x=t.closest('[data-p2cap]')){e.stopPropagation();p2go(+x.dataset.p2cap);return;}
  if(x=t.closest('[data-p2fiche]')){e.stopPropagation();const b=P2B[+x.dataset.p2fiche],id=p2id(b);if(id&&pbBoat(id)){S.pbFrom=null;S.pb.sel=id;S.pb.view='fiche';location.hash='#bateaux';}else toast(`${b.n} : pas encore de fiche dans « Mes bateaux »`);return;}
  if(t.closest('[data-p2msg]')){e.stopPropagation();location.hash='#messages';return;}
  if(x=t.closest('.p2 .card-h')){const c=x.closest('.card');p2open(c,!c.classList.contains('open'));return;}
},true);
document.addEventListener('change',e=>{if(route()!=='capteurs')return;const t=e.target;
  if(t.matches('[data-p2sort]')){S.p2.sort=t.value;p2save();render();const s=document.querySelector('[data-p2sort]');if(s)s.focus();}
  else if(t.matches('[data-p2cmp]')){S.p2.cmp=t.value;if(S.p2.cmp)S.p2.sort='grav';p2save();render();const s=document.querySelector('[data-p2cmp]');if(s)s.focus();}},true);
{let apT=null;
 document.addEventListener('mouseover',e=>{const h=e.target.closest&&e.target.closest('.p2 .card-h');if(!h)return;clearTimeout(apT);apT=setTimeout(()=>p2open(h.closest('.card'),true),300);});
 document.addEventListener('mouseout',e=>{const c=e.target.closest&&e.target.closest('.p2 .card');if(!c)return;if(e.target.closest('.card-h'))clearTimeout(apT);if(!c.contains(e.relatedTarget))p2open(c,false);});
 document.addEventListener('keydown',e=>{const h=e.target.closest&&e.target.closest('.p2 .card-h');if(h&&(e.key==='Enter'||e.key===' ')){e.preventDefault();const c=h.closest('.card');p2open(c,!c.classList.contains('open'));}
   else if(e.key==='Escape')p2open(null);});}
renderNav();

/* ======================= PROD : Insights quand plus aucun capteur n'est en alerte (maquette « Aucune alerte ») ======================= */
S.p2.calm=/[?&]calme=1/.test(location.search)||!!S.p2.calm;
const P2CALM=P2B.map(b=>({...b,st:'ok',todo:'Rien à faire : tout est normal.',list:b.list.map(x=>x.st==='ok'?x:{...x,st:'ok',tip:P2S[x.k][2],v:P2S[x.k][2].replace(/^OK · /,'')})}));
{const v0=vCapteurs;vCapteurs=function(){const calm=S.p2.calm,B=calm?P2CALM:P2B;
  /* la vue d'origine lit P2B : on la fait lire les données calmes le temps du rendu */
  const keep=P2B.slice();if(calm)P2B.splice(0,P2B.length,...P2CALM);let h;try{h=v0.apply(this,arguments);}finally{if(calm)P2B.splice(0,P2B.length,...keep);}
  if(calm){const t=document.createElement('div');t.innerHTML=h;const f=t.querySelector('.filtres');if(f)f.insertAdjacentHTML('afterend',`<p class="calm" role="status">${p2img('circle-check',18)}<span>Aucune alerte capteur</span></p>`);h=t.innerHTML;}
  return h;};}
{const n=NAV.find(x=>x.h==='capteurs');if(n)n.cnt=()=>S.p2.calm?0:14;}
/* bouton de démo dans la barre du prototype */
{const rt3=renderTop;renderTop=function(){rt3.apply(this,arguments);const s=document.querySelector('#topbar .phase');if(!s||document.querySelector('[data-p2calm]'))return;
  s.insertAdjacentHTML('afterend',`<button class="btn btn-ghost btn-sm" data-p2calm aria-pressed="${!!S.p2.calm}" title="Montrer Insights sans aucune alerte">Démo : aucune alerte</button>`);};renderTop();}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-p2calm]');if(!b)return;S.p2.calm=!S.p2.calm;p2save();b.setAttribute('aria-pressed',String(S.p2.calm));if(route()!=='capteurs')location.hash='#capteurs';else{render();renderNav();}toast(S.p2.calm?'Démo : aucun capteur en alerte':'Démo : alertes affichées');});

/* ======================= PROD : détail d'un bateau depuis Insights (maquette « Insights · Détail bateau », avec ou sans abonnement) ======================= */
S.p2.open=null;S.p2sub=lsGet('sp-p2sub',{})||{};
const p2hasSub=b=>S.p2sub[b.n]!=null?!!S.p2sub[b.n]:b.i%2===0;
const P2D_ST={al:'Alerte',wa:'À surveiller'};
const p2gauge=(pct,st)=>{const r=16.5,C=2*Math.PI*r,p=Math.max(0,Math.min(100,pct))/100,col=st==='al'?'#d32f2f':st==='wa'?'#f08623':'#64748b';
  return `<svg class="d-g" width="36" height="36" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="3"/><circle cx="18" cy="18" r="${r}" fill="none" stroke="${col}" stroke-width="3" stroke-dasharray="${(p*C).toFixed(2)} ${C.toFixed(2)}" transform="rotate(-90 18 18)"/></svg>`;};
/* familles et capteurs du détail (valeurs de la maquette, remplacées par celles du bateau quand il en a) */
const P2FAM=[
 ['Système','Le boîtier Seanapps : réseau, alimentation, position',[['sig','Réseau du boîtier','3 / 5 barres','d-reseau'],['boitier','Batterie du boîtier','96 %','d-boitier',96],['gps','Position GPS','8 satellites','d-gps']]],
 ['Énergie','Batteries, courant du port, solaire',[['batt','Batterie de service','12,5 V','d-batt'],['battM','Batterie moteur','12,6 V','d-batt'],['quai','Prise de quai','Branché','d-quai'],['v:autonomie','Autonomie','3 jours','d-autonomie',null,'Temps restant sur batterie']]],
 ['Sécurité','Porte, présence, eau dans la cale',[['porte','Porte de cabine','Fermée','d-porte',null,null,['82 %','Bon']],['mvt','Détecteur de mouvement','Aucun','d-mouvement',null,null,['64 %','Moyen']],['cale','Eau dans la cale','Sec','d-cale',null,null,['90 %','Excellent']],['v:weekend','Utilisable ce week-end','Oui','d-weekend',null,'Prêt à sortir en mer ou non'],['v:geofence','Geofence','Dans la zone','d-geofence',null,'Alerte si le bateau quitte sa zone']]],
 ['Environnement','L’air dans la cabine et la météo',[['hum','Humidité cabine','59 %','d-hum',59,null,['77 %','Bon']],['temp','Température cabine','16 °C','d-temp',null,null,['77 %','Bon']],['pres','Pression atmosphérique','1 009 hPa','d-pression'],['v:gel','Risque de gel','Faible','d-gel',null,'Alerte avant le gel']]],
 ['Usage','Moteur, sorties en mer, carburant',[['eh','Heures moteur','1 240 h','d-moteur'],['carb','Carburant','65 %','d-carb',65],['eau','Eau douce consommée','42 L','d-eau'],['noires','Eaux noires','30 %','s-noires',30]]]];
function p2sens(b,key){const x=b.list.find(y=>y.k===key);return x||null;}
function p2scard(b,s,sub){const [k,name,val0,icon,gauge,promise,bt]=s,virt=k.startsWith('v:'),x=virt?null:p2sens(b,k);
  if(k==='noires'&&!x)return '';
  const st=x?x.st:'ok',val=x&&x.st!=='ok'?x.v:(x&&k==='batt'?x.v:val0),pct=gauge!=null?(x&&/%/.test(x.v)?parseInt(x.v,10):gauge):null;
  if(virt&&!sub)return `<button class="d-sc d-lock" data-p2unlock="${b.i}"><span class="d-r d-r-lock">${p2img(icon,18)}</span><span class="d-c"><span class="d-l1"><b>${esc(name)}</b><span class="d-unl">${p2img('d-cadenas',14)}Débloquer</span></span><span class="d-l2"><span class="d-tag d-tag-g">${p2img('d-virtuel-gris',12)}Virtuel</span><span class="d-pr">${esc(promise)}</span></span></span></button>`;
  const ring=pct!=null?`<span class="d-r d-r-g">${p2gauge(pct,st)}${p2img(icon,18)}</span>`:`<span class="d-r is-${st}">${p2img(icon,18)}</span>`;
  const l2=virt?`<span class="d-tag">${p2img('d-virtuel',12)}Virtuel</span><span class="d-t">il y a 6 min</span>`
    :`<span class="d-t">il y a 6 min</span>${bt?`<span class="d-bt">${p2img('d-pile',14)}${bt[0]}</span><span class="d-bt">${p2img('d-signal',14)}${bt[1]}</span>`:''}${st!=='ok'?`<span class="d-sp"></span><span class="d-st">${P2D_ST[st]}</span>`:''}`;
  return `<button class="d-sc ${virt?'d-virt':''} is-${st}" data-p2sc="${b.i}|${virt?'':k}"><span class="d-cap">${ring}</span><span class="d-c"><span class="d-l1"><b>${esc(name)}</b><span class="d-v">${esc(val)}</span></span><span class="d-l2">${l2}</span></span></button>`;}
function p2detail(b){const sub=p2hasSub(b),pb=b.list.filter(x=>x.st!=='ok'),pid=p2id(b),pbo=pid?boat(pid):null,model=pbo&&pbo.model?pbo.model:({prestige:'Prestige 520',jeanneau:'Sun Odyssey 410',beneteau:'Oceanis 30.1',fourwinns:'Four Winns H2',lagoon:'Lagoon 42',excess:'Excess 11',wellcraft:'Wellcraft 355'}[b.brand]);
  const first=b.owner.split(' ')[0],harbour=b.port.split(',')[0],P2PORT={'Port Olona':['Les Sables-d’Olonne','Capitainerie de Port Olona'],'Port des Minimes':['La Rochelle','Capitainerie des Minimes'],'Port de Saint-Gilles-Croix-de-Vie':['Les Sables-d’Olonne','Capitainerie de Saint-Gilles'],'Port de Pornic':['Pornic','Capitainerie de Pornic'],'Port-Haliguen':['Quiberon','Capitainerie de Port-Haliguen'],'Port du Crouesty':['Arzon','Capitainerie du Crouesty']},pp=P2PORT[harbour]||[b.port.split(', ').pop(),'Capitainerie du port'],city=pp[0];
  const fams=P2FAM.map(([t,d,L])=>{const cards=L.map(s=>p2scard(b,s,sub)).filter(Boolean),phys=L.filter(s=>!s[0].startsWith('v:')&&(s[0]!=='noires'||p2sens(b,'noires'))).length,virt=L.filter(s=>s[0].startsWith('v:')).length;
    const bad=L.map(s=>p2sens(b,s[0])).filter(x=>x&&x.st!=='ok'),w=bad.some(x=>x.st==='al')?'al':bad.length?'wa':'';
    const right=w?`<span class="d-badge is-${w}">${P2D_ST[w]}</span>`:`<p class="d-fr">${phys} capteurs${virt?(sub?` + ${virt} virtuel${virt>1?'s':''} · tout est normal`:` · ${virt} virtuel${virt>1?'s':''} verrouillé${virt>1?'s':''}`):' · tout est normal'}</p>`;
    return `<section class="d-fam"><div class="d-fh"><div class="d-ft"><div class="d-fn"><h2>${t}</h2><button class="d-fi" data-info title="Guide des capteurs" aria-label="Guide des capteurs : ${t}">${p2img('d-info',18)}</button></div><p>${d}</p></div>${right}</div><div class="d-grid">${cards.join('')}</div></section>`;}).join('');
  const journal=[[pb[0]?(pb[0].st==='al'?'al':'wa'):'gray','mesuré le 2 nov.',pb[0]?`${P2S[pb[0].k][1]} : ${pb[0].tip.split(' · ')[0].toLowerCase()} (${pb[0].v})`:'Aucun capteur hors seuil'],['gray','dernier envoi','Le boîtier a envoyé ses valeurs il y a 6 min'],['blue','sam. 7 · 10 h 39','Porte ouverte puis fermée : propriétaire à bord'],['gray','dim. 8 · 16 h','Sortie en mer · 3 h 24 de moteur'],['gray','ven. 6 · 13 h','Batterie de service chargée à 100 %']];
  return `<div class="p2d">
  <div class="d-hd"><button class="d-back" data-p2back title="Retour à Insights" aria-label="Retour à Insights">${p2img('d-chevron-left',16)}</button><h1 class="d-title">${esc(b.n)}</h1>${b.st!=='ok'?`<span class="d-badge is-${b.st}">${P2D_ST[b.st]}</span>`:''}<p class="d-sub">${esc(b.owner)} · ${esc(model)}</p><span class="d-sp"></span><button class="d-bilan" data-pdtoast="Bilan téléchargé (démo)">Télécharger le bilan</button></div>
  <section class="d-bref"><div class="d-infos">
    <div class="d-info"><p class="d-lab">${p2img('d-anchor',14)}Où est le bateau</p><p class="d-big">${b.sea?'En navigation au large':esc(harbour)}</p><p class="d-sm">${b.sea?esc(b.port):'Site des Sables'}</p></div>
    <div class="d-info"><p class="d-lab">${p2img('d-user',14)}Le client</p><p class="d-big">${esc(b.owner)}</p><p class="d-sm">${esc(city)} · 25 km du bateau</p><p class="d-ph">06 39 98 89 69</p>
      <div class="d-call"><p>${esc(first)} préfère les appels</p><div class="d-btns"><button class="d-pri" data-pdtoast="Appel de ${esc(b.owner)} (démo)">Appeler</button><button class="d-out" data-p2msg>Message</button></div></div></div>
    <div class="d-info"><p class="d-lab">${p2img('d-phone',14)}Contacts sur place</p><p class="d-big">${esc(pp[1])}</p><p class="d-sm">Ouverte 8 h – 19 h</p></div></div>
    <div class="d-todo is-${b.st}">${p2img(b.st==='ok'?'circle-check':'d-triangle',16)}<p>${esc(b.todo)}</p></div></section>
  <div class="d-aj"><section class="d-alert"><h2>${pb.length?(pb.length>1?'Capteurs en alerte':'Capteur en alerte'):'Aucun capteur en alerte'}</h2>${pb.map(x=>{const f=P2FAM.flatMap(f=>f[2]).find(s=>s[0]===x.k)||[x.k,P2S[x.k][1],x.v,P2S[x.k][0]];return p2scard(b,f,sub);}).join('')}<p class="d-note">${pb.length?esc(b.todo.replace(/^À (faire|surveiller) : /,'À prévoir : ')):'Tous les capteurs sont dans leurs seuils.'}</p></section>
    <section class="d-jour"><h2>Journal de bord</h2><ol>${journal.map(([c,t,x],i)=>`<li><span class="d-pu">${i?'<i class="d-f0"></i>':''}<span class="d-dot is-${c}"></span>${i<journal.length-1?'<i class="d-f1"></i>':''}</span><span class="d-ev"><small>${t}</small><span>${esc(x)}</span></span></li>`).join('')}</ol></section></div>
  <p class="d-cons">${p2img('nav-insights',16)}Touchez un capteur pour voir sa courbe, plusieurs pour les croiser.</p>
  ${fams}</div>`;}
{const v1=vCapteurs;vCapteurs=function(){if(S.p2.open!=null&&P2B[S.p2.open])return p2detail(S.p2.calm?P2CALM[S.p2.open]:P2B[S.p2.open]);return v1.apply(this,arguments);};}
function p2show(i){S.p2.open=i;S.pbFrom=null;if(route()!=='capteurs')location.hash='#capteurs';else render();const v=document.getElementById('view');if(v)v.scrollTop=0;const b=document.querySelector('.p2d .d-back');if(b)b.focus({preventScroll:true});}
window.addEventListener('click',e=>{if(route()!=='capteurs')return;const t=e.target.closest&&e.target;if(!t)return;let x;
  if(t.closest('[data-p2back]')){e.stopPropagation();const i=S.p2.open;S.p2.open=null;render();const c=document.querySelector(`[data-p2card="${i}"] .card-h`);if(c){c.scrollIntoView({block:'center'});c.focus({preventScroll:true});}return;}
  if(x=t.closest('[data-p2unlock]')){e.stopPropagation();const b=P2B[+x.dataset.p2unlock];S.p2sub[b.n]=1;lsSet('sp-p2sub',S.p2sub);render();toast('Abonnement Insight activé pour '+b.n+' (démo)');return;}
  if(x=t.closest('[data-p2sc]')){e.stopPropagation();const [i,k]=x.dataset.p2sc.split('|');if(!k){toast('Capteur virtuel : courbe bientôt disponible');return;}p2go(+i,k);return;}
  if(x=t.closest('[data-p2cap]')){e.stopPropagation();p2show(+x.dataset.p2cap);return;}
  if(t.closest('.p2 .ap'))return;
  if(x=t.closest('[data-p2k]')){e.stopPropagation();p2show(+x.dataset.p2k.split('|')[0]);return;}
  if(x=t.closest('.p2 .card')){e.stopPropagation();p2show(+x.dataset.p2card);return;}
},true);
document.addEventListener('keydown',e=>{const h=e.target.closest&&e.target.closest('.p2 .card-h');if(h&&e.key==='Enter'){e.preventDefault();e.stopPropagation();p2show(+h.closest('.card').dataset.p2card);}},true);
/* le menu « Insights » ramène toujours à la liste */
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('.nav a[href="#capteurs"]');if(a)S.p2.open=null;},true);
