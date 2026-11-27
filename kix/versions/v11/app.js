/* Seanapps Pro · prototype (données d’exemple) */
const BUILD='18/11 à 09:43';
/* Icônes : bibliothèque Seanapps (Seanapps/Library, style Lucide, trait 1,5) */
const I = {"info": "<path d=\"M12 16V12M12 8H12.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z\"/>", "grid": "<path d=\"M9 3H4C3.44772 3 3 3.44772 3 4V11C3 11.5523 3.44772 12 4 12H9C9.55228 12 10 11.5523 10 11V4C10 3.44772 9.55228 3 9 3Z\"/><path d=\"M20 3H15C14.4477 3 14 3.44772 14 4V7C14 7.55228 14.4477 8 15 8H20C20.5523 8 21 7.55228 21 7V4C21 3.44772 20.5523 3 20 3Z\"/><path d=\"M20 12H15C14.4477 12 14 12.4477 14 13V20C14 20.5523 14.4477 21 15 21H20C20.5523 21 21 20.5523 21 20V13C21 12.4477 20.5523 12 20 12Z\"/><path d=\"M9 16H4C3.44772 16 3 16.4477 3 17V20C3 20.5523 3.44772 21 4 21H9C9.55228 21 10 20.5523 10 20V17C10 16.4477 9.55228 16 9 16Z\"/>", "boat": "<path d=\"M10 2L21 14H3L10 2ZM10 2V18M22 18H2C2 19.0609 2.42143 20.0783 3.17157 20.8284C3.92172 21.5786 4.93913 22 6 22H18C19.0609 22 20.0783 21.5786 20.8284 20.8284C21.5786 20.0783 22 19.0609 22 18Z\"/>", "search": "<path d=\"M21.0002 21L16.7002 16.7M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z\"/>", "bell": "<path d=\"M10.3 21C10.4674 21.3044 10.7135 21.5583 11.0125 21.7352C11.3116 21.912 11.6526 22.0053 12 22.0053C12.3475 22.0053 12.6885 21.912 12.9876 21.7352C13.2866 21.5583 13.5327 21.3044 13.7 21M6 8C6 6.4087 6.63214 4.88258 7.75736 3.75736C8.88258 2.63214 10.4087 2 12 2C13.5913 2 15.1174 2.63214 16.2426 3.75736C17.3679 4.88258 18 6.4087 18 8C18 15 21 17 21 17H3C3 17 6 15 6 8Z\"/>", "chev": "<path d=\"M9 18L15 12L9 6\"/>", "back": "<path d=\"M15 18L9 12L15 6\"/>", "users": "<path d=\"M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H6C4.93913 15 3.92172 15.4214 3.17157 16.1716C2.42143 16.9217 2 17.9391 2 19V21M22 20.9999V18.9999C21.9993 18.1136 21.7044 17.2527 21.1614 16.5522C20.6184 15.8517 19.8581 15.3515 19 15.1299M16 3.12988C16.8604 3.35018 17.623 3.85058 18.1676 4.55219C18.7122 5.2538 19.0078 6.11671 19.0078 7.00488C19.0078 7.89305 18.7122 8.75596 18.1676 9.45757C17.623 10.1592 16.8604 10.6596 16 10.8799M13 7C13 9.20914 11.2091 11 9 11C6.79086 11 5 9.20914 5 7C5 4.79086 6.79086 3 9 3C11.2091 3 13 4.79086 13 7Z\"/>", "msg": "<path d=\"M18 9H20C20.5304 9 21.0391 9.21071 21.4142 9.58579C21.7893 9.96086 22 10.4696 22 11V22L18 18H12C11.4696 18 10.9609 17.7893 10.5858 17.4142C10.2107 17.0391 10 16.5304 10 16V15M14 9C14 9.53043 13.7893 10.0391 13.4142 10.4142C13.0391 10.7893 12.5304 11 12 11H6L2 15V4C2 2.9 2.9 2 4 2H12C12.5304 2 13.0391 2.21071 13.4142 2.58579C13.7893 2.96086 14 3.46957 14 4V9Z\"/>", "key": "<path d=\"M2 17.9999V20.9999C2 21.5999 2.4 21.9999 3 21.9999H7V18.9999H10V15.9999H12L13.4 14.5999C14.7898 15.0841 16.3028 15.0822 17.6915 14.5947C19.0801 14.1071 20.2622 13.1628 21.0444 11.916C21.8265 10.6693 22.1624 9.19409 21.9971 7.73165C21.8318 6.26922 21.1751 4.90617 20.1344 3.86549C19.0937 2.8248 17.7307 2.1681 16.2683 2.00281C14.8058 1.83751 13.3306 2.17341 12.0839 2.95556C10.8372 3.7377 9.89279 4.91979 9.40525 6.30844C8.91771 7.69708 8.91585 9.21008 9.4 10.5999L2 17.9999Z\"/><path d=\"M16.5 8C16.7761 8 17 7.77614 17 7.5C17 7.22386 16.7761 7 16.5 7C16.2239 7 16 7.22386 16 7.5C16 7.77614 16.2239 8 16.5 8Z\"/>", "clip": "<path d=\"M16 4H18C18.5304 4 19.0391 4.21071 19.4142 4.58579C19.7893 4.96086 20 5.46957 20 6V20C20 20.5304 19.7893 21.0391 19.4142 21.4142C19.0391 21.7893 18.5304 22 18 22H6C5.46957 22 4.96086 21.7893 4.58579 21.4142C4.21071 21.0391 4 20.5304 4 20V6C4 5.46957 4.21071 4.96086 4.58579 4.58579C4.96086 4.21071 5.46957 4 6 4H8M12 11H16M12 16H16M8 11H8.01M8 16H8.01M9 2H15C15.5523 2 16 2.44772 16 3V5C16 5.55228 15.5523 6 15 6H9C8.44772 6 8 5.55228 8 5V3C8 2.44772 8.44772 2 9 2Z\"/>", "hist": "<path d=\"M3 12C3 13.78 3.52784 15.5201 4.51677 17.0001C5.50571 18.4802 6.91131 19.6337 8.55585 20.3149C10.2004 20.9961 12.01 21.1743 13.7558 20.8271C15.5016 20.4798 17.1053 19.6226 18.364 18.364C19.6226 17.1053 20.4798 15.5016 20.8271 13.7558C21.1743 12.01 20.9961 10.2004 20.3149 8.55585C19.6337 6.91131 18.4802 5.50571 17.0001 4.51677C15.5201 3.52784 13.78 3 12 3C9.48395 3.00947 7.06897 3.99122 5.26 5.74L3 8M8 8H3V3M12 7V12L16 14\"/>", "share": "<path d=\"M8.59009 13.51L15.4201 17.49M15.4101 6.51001L8.59009 10.49M21 5C21 6.65685 19.6569 8 18 8C16.3431 8 15 6.65685 15 5C15 3.34315 16.3431 2 18 2C19.6569 2 21 3.34315 21 5ZM9 12C9 13.6569 7.65685 15 6 15C4.34315 15 3 13.6569 3 12C3 10.3431 4.34315 9 6 9C7.65685 9 9 10.3431 9 12ZM21 19C21 20.6569 19.6569 22 18 22C16.3431 22 15 20.6569 15 19C15 17.3431 16.3431 16 18 16C19.6569 16 21 17.3431 21 19Z\"/>", "euro": "<path d=\"M4 10H16M4 14H13M19.0002 6.00003C17.5772 4.70768 15.7224 3.99427 13.8002 4.00003C12.7627 4.01308 11.7379 4.23037 10.7845 4.63949C9.83098 5.0486 8.96742 5.64153 8.24311 6.38442C7.5188 7.1273 6.94792 8.00559 6.56307 8.96913C6.17822 9.93266 5.98694 10.9626 6.00015 12C6.00015 16.4 9.50015 20 13.8002 20C15.8002 20 17.6002 19.2 19.0002 18\"/>", "gear": "<path d=\"M12.222 2H11.782C11.2515 2 10.7428 2.21071 10.3677 2.58579C9.99267 2.96086 9.78195 3.46957 9.78195 4V4.18C9.7816 4.53073 9.68901 4.87519 9.51349 5.17884C9.33797 5.48248 9.08569 5.73464 8.78195 5.91L8.35196 6.16C8.04792 6.33554 7.70303 6.42795 7.35195 6.42795C7.00088 6.42795 6.65599 6.33554 6.35195 6.16L6.20195 6.08C5.74302 5.81526 5.19779 5.74344 4.68596 5.88031C4.17412 6.01717 3.73751 6.35154 3.47196 6.81L3.25196 7.19C2.98722 7.64893 2.9154 8.19416 3.05226 8.706C3.18913 9.21783 3.52349 9.65445 3.98196 9.92L4.13196 10.02C4.43423 10.1945 4.68557 10.4451 4.86101 10.7468C5.03644 11.0486 5.12985 11.391 5.13196 11.74V12.25C5.13335 12.6024 5.04161 12.949 4.866 13.2545C4.69039 13.5601 4.43716 13.8138 4.13196 13.99L3.98196 14.08C3.52349 14.3456 3.18913 14.7822 3.05226 15.294C2.9154 15.8058 2.98722 16.3511 3.25196 16.81L3.47196 17.19C3.73751 17.6485 4.17412 17.9828 4.68596 18.1197C5.19779 18.2566 5.74302 18.1847 6.20195 17.92L6.35195 17.84C6.65599 17.6645 7.00088 17.5721 7.35195 17.5721C7.70303 17.5721 8.04792 17.6645 8.35196 17.84L8.78195 18.09C9.08569 18.2654 9.33797 18.5175 9.51349 18.8212C9.68901 19.1248 9.7816 19.4693 9.78195 19.82V20C9.78195 20.5304 9.99267 21.0391 10.3677 21.4142C10.7428 21.7893 11.2515 22 11.782 22H12.222C12.7524 22 13.2611 21.7893 13.6362 21.4142C14.0112 21.0391 14.222 20.5304 14.222 20V19.82C14.2223 19.4693 14.3149 19.1248 14.4904 18.8212C14.6659 18.5175 14.9182 18.2654 15.222 18.09L15.652 17.84C15.956 17.6645 16.3009 17.5721 16.652 17.5721C17.003 17.5721 17.3479 17.6645 17.652 17.84L17.802 17.92C18.2609 18.1847 18.8061 18.2566 19.318 18.1197C19.8298 17.9828 20.2664 17.6485 20.532 17.19L20.752 16.8C21.0167 16.3411 21.0885 15.7958 20.9516 15.284C20.8148 14.7722 20.4804 14.3356 20.022 14.07L19.872 13.99C19.5667 13.8138 19.3135 13.5601 19.1379 13.2545C18.9623 12.949 18.8706 12.6024 18.872 12.25V11.75C18.8706 11.3976 18.9623 11.051 19.1379 10.7455C19.3135 10.4399 19.5667 10.1862 19.872 10.01L20.022 9.92C20.4804 9.65445 20.8148 9.21783 20.9516 8.706C21.0885 8.19416 21.0167 7.64893 20.752 7.19L20.532 6.81C20.2664 6.35154 19.8298 6.01717 19.318 5.88031C18.8061 5.74344 18.2609 5.81526 17.802 6.08L17.652 6.16C17.3479 6.33554 17.003 6.42795 16.652 6.42795C16.3009 6.42795 15.956 6.33554 15.652 6.16L15.222 5.91C14.9182 5.73464 14.6659 5.48248 14.4904 5.17884C14.3149 4.87519 14.2223 4.53073 14.222 4.18V4C14.222 3.46957 14.0112 2.96086 13.6362 2.58579C13.2611 2.21071 12.7524 2 12.222 2Z\"/><path d=\"M12.002 15C13.6588 15 15.002 13.6569 15.002 12C15.002 10.3431 13.6588 9 12.002 9C10.3451 9 9.00195 10.3431 9.00195 12C9.00195 13.6569 10.3451 15 12.002 15Z\"/>", "award": "<path d=\"M15.477 12.8899L16.992 21.4159C17.009 21.5163 16.9949 21.6195 16.9516 21.7116C16.9084 21.8038 16.838 21.8806 16.7499 21.9317C16.6619 21.9828 16.5603 22.0058 16.4588 21.9976C16.3573 21.9894 16.2607 21.9504 16.182 21.8859L12.602 19.1989C12.4292 19.0698 12.2192 19 12.0035 19C11.7878 19 11.5778 19.0698 11.405 19.1989L7.819 21.8849C7.74032 21.9493 7.64386 21.9882 7.54249 21.9964C7.44112 22.0046 7.33967 21.9817 7.25166 21.9308C7.16365 21.8798 7.09327 21.8032 7.04991 21.7112C7.00656 21.6192 6.99228 21.5162 7.009 21.4159L8.523 12.8899M18 8C18 11.3137 15.3137 14 12 14C8.68629 14 6 11.3137 6 8C6 4.68629 8.68629 2 12 2C15.3137 2 18 4.68629 18 8Z\"/>", "check": "<path d=\"M20 6L9 17L4 12\"/>", "filter": "<path d=\"M3 6H21M7 12H17M10 18H14\"/>", "mail": "<path d=\"M22 7L13.03 12.7C12.7213 12.8934 12.3643 12.996 12 12.996C11.6357 12.996 11.2787 12.8934 10.97 12.7L2 7M4 4H20C21.1046 4 22 4.89543 22 6V18C22 19.1046 21.1046 20 20 20H4C2.89543 20 2 19.1046 2 18V6C2 4.89543 2.89543 4 4 4Z\"/>", "phone": "<path d=\"M21.9975 16.92V19.92C21.9986 20.1985 21.9416 20.4742 21.83 20.7293C21.7184 20.9845 21.5548 21.2136 21.3496 21.4019C21.1443 21.5901 20.9021 21.7335 20.6382 21.8227C20.3744 21.9119 20.0949 21.9451 19.8175 21.92C16.7403 21.5856 13.7845 20.5341 11.1875 18.85C8.77132 17.3147 6.72283 15.2662 5.18749 12.85C3.49747 10.2412 2.44573 7.27099 2.11749 4.18C2.0925 3.90347 2.12537 3.62476 2.21399 3.36162C2.30262 3.09849 2.44506 2.85669 2.63226 2.65162C2.81945 2.44655 3.0473 2.28271 3.30128 2.17052C3.55527 2.05833 3.82983 2.00026 4.10749 2H7.10749C7.5928 1.99522 8.06328 2.16708 8.43125 2.48353C8.79922 2.79999 9.03957 3.23945 9.10749 3.72C9.23411 4.68007 9.46894 5.62273 9.80749 6.53C9.94204 6.88792 9.97115 7.27691 9.8914 7.65088C9.81164 8.02485 9.62635 8.36811 9.35749 8.64L8.08749 9.91C9.51105 12.4135 11.5839 14.4864 14.0875 15.91L15.3575 14.64C15.6294 14.3711 15.9726 14.1858 16.3466 14.1061C16.7206 14.0263 17.1096 14.0555 17.4675 14.19C18.3748 14.5286 19.3174 14.7634 20.2775 14.89C20.7633 14.9585 21.2069 15.2032 21.524 15.5775C21.8412 15.9518 22.0097 16.4296 21.9975 16.92Z\"/>", "x": "<path d=\"M18 6L6 18M6 6L18 18\"/>", "pulse": "<path d=\"M22 12H19.52C19.083 11.9991 18.6577 12.1413 18.3091 12.405C17.9606 12.6686 17.708 13.0392 17.59 13.46L15.24 21.82C15.2249 21.8719 15.1933 21.9175 15.15 21.95C15.1067 21.9825 15.0541 22 15 22C14.9459 22 14.8933 21.9825 14.85 21.95C14.8067 21.9175 14.7751 21.8719 14.76 21.82L9.24 2.18C9.22485 2.12807 9.19327 2.08246 9.15 2.05C9.10673 2.01754 9.05409 2 9 2C8.94591 2 8.89327 2.01754 8.85 2.05C8.80673 2.08246 8.77515 2.12807 8.76 2.18L6.41 10.54C6.29246 10.9592 6.04138 11.3285 5.69486 11.592C5.34835 11.8555 4.92532 11.9988 4.49 12H2\"/>", "clock": "<path d=\"M12 6V12L16 14M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z\"/>", "edit": "<path d=\"M15 5L19 9M21.1739 6.81189C21.7026 6.28332 21.9997 5.56636 21.9998 4.81875C21.9999 4.07113 21.703 3.3541 21.1744 2.82539C20.6459 2.29668 19.9289 1.99961 19.1813 1.99951C18.4337 1.99942 17.7166 2.29632 17.1879 2.82489L3.84193 16.1739C3.60975 16.4054 3.43805 16.6904 3.34193 17.0039L2.02093 21.3559C1.99509 21.4424 1.99314 21.5342 2.01529 21.6217C2.03743 21.7092 2.08285 21.7891 2.14673 21.8529C2.21061 21.9167 2.29055 21.962 2.37809 21.984C2.46563 22.006 2.55749 22.0039 2.64393 21.9779L6.99693 20.6579C7.3101 20.5626 7.59511 20.392 7.82693 20.1609L21.1739 6.81189Z\"/>", "wifi": "<path d=\"M12 20H12.01M2 8.8199C4.75011 6.36013 8.31034 5.00024 12 5.00024C15.6897 5.00024 19.2499 6.36013 22 8.8199M5 12.8591C6.86929 11.0268 9.38247 10.0005 12 10.0005C14.6175 10.0005 17.1307 11.0268 19 12.8591M8.5 16.429C9.43464 15.5129 10.6912 14.9998 12 14.9998C13.3088 14.9998 14.5654 15.5129 15.5 16.429\"/>", "user": "<path d=\"M19 21V19C19 17.9391 18.5786 16.9217 17.8284 16.1716C17.0783 15.4214 16.0609 15 15 15H9C7.93913 15 6.92172 15.4214 6.17157 16.1716C5.42143 16.9217 5 17.9391 5 19V21M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z\"/>", "sparkle": "<path d=\"M19.9985 3V7M21.9985 5H17.9985M3.99854 17V19M4.99854 18H2.99854M9.93548 15.5C9.8462 15.1539 9.66581 14.8381 9.41309 14.5854C9.16037 14.3327 8.84455 14.1523 8.49848 14.063L2.36348 12.481C2.25881 12.4513 2.16668 12.3883 2.10109 12.3014C2.03549 12.2146 2 12.1088 2 12C2 11.8912 2.03549 11.7854 2.10109 11.6986C2.16668 11.6118 2.25881 11.5487 2.36348 11.519L8.49848 9.93601C8.84442 9.84681 9.16017 9.66658 9.41288 9.41404C9.66559 9.16151 9.84604 8.84589 9.93548 8.50001L11.5175 2.36501C11.5469 2.25992 11.6099 2.16735 11.6968 2.1014C11.7837 2.03545 11.8899 1.99976 11.999 1.99976C12.1081 1.99976 12.2142 2.03545 12.3012 2.1014C12.3881 2.16735 12.4511 2.25992 12.4805 2.36501L14.0615 8.50001C14.1508 8.84608 14.3311 9.1619 14.5839 9.41462C14.8366 9.66734 15.1524 9.84773 15.4985 9.93701L21.6335 11.518C21.739 11.5471 21.832 11.61 21.8983 11.6971C21.9646 11.7841 22.0005 11.8906 22.0005 12C22.0005 12.1094 21.9646 12.2159 21.8983 12.3029C21.832 12.39 21.739 12.4529 21.6335 12.482L15.4985 14.063C15.1524 14.1523 14.8366 14.3327 14.5839 14.5854C14.3311 14.8381 14.1508 15.1539 14.0615 15.5L12.4795 21.635C12.4501 21.7401 12.3871 21.8327 12.3002 21.8986C12.2132 21.9646 12.1071 22.0003 11.998 22.0003C11.8889 22.0003 11.7827 21.9646 11.6958 21.8986C11.6089 21.8327 11.5459 21.7401 11.5165 21.635L9.93548 15.5Z\"/>", "eye": "<path d=\"M2 12C2 12 5 5 12 5C19 5 22 12 22 12C22 12 19 19 12 19C5 19 2 12 2 12Z\"/><path d=\"M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z\"/>", "alert": "<path d=\"M12.0024 9V13M12.0024 17H12.0124M21.7324 18L13.7324 3.99998C13.5579 3.69218 13.305 3.43617 12.9993 3.25805C12.6936 3.07993 12.3462 2.98608 11.9924 2.98608C11.6386 2.98608 11.2911 3.07993 10.9854 3.25805C10.6798 3.43617 10.4268 3.69218 10.2524 3.99998L2.25237 18C2.07605 18.3053 1.9836 18.6519 1.98438 19.0045C1.98516 19.3571 2.07915 19.7032 2.25682 20.0078C2.43449 20.3124 2.68952 20.5646 2.99607 20.7388C3.30261 20.9131 3.64978 21.0032 4.00237 21H20.0024C20.3533 20.9996 20.6979 20.9069 21.0017 20.7313C21.3054 20.5556 21.5576 20.3031 21.7329 19.9991C21.9082 19.6951 22.0004 19.3504 22.0003 18.9995C22.0002 18.6486 21.9078 18.3039 21.7324 18Z\"/>", "target": "<path d=\"M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z\"/><path d=\"M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18Z\"/><path d=\"M12 14C13.1046 14 14 13.1046 14 12C14 10.8954 13.1046 10 12 10C10.8954 10 10 10.8954 10 12C10 13.1046 10.8954 14 12 14Z\"/>", "star": "<path d=\"M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z\"/>", "book": "<path d=\"M12 7C12 5.93913 11.5786 4.92172 10.8284 4.17157C10.0783 3.42143 9.06087 3 8 3H2V18H9C9.79565 18 10.5587 18.3161 11.1213 18.8787C11.6839 19.4413 12 20.2044 12 21M12 7V21M12 7C12 5.93913 12.4214 4.92172 13.1716 4.17157C13.9217 3.42143 14.9391 3 16 3H22V18H15C14.2044 18 13.4413 18.3161 12.8787 18.8787C12.3161 19.4413 12 20.2044 12 21\"/>", "zap": "<path d=\"M4.00341 14C3.81418 14.0006 3.62864 13.9476 3.46836 13.847C3.30809 13.7464 3.17964 13.6024 3.09796 13.4317C3.01628 13.261 2.9847 13.0706 3.00691 12.8827C3.02912 12.6947 3.10419 12.517 3.22341 12.37L13.1234 2.17C13.1977 2.08428 13.2989 2.02636 13.4104 2.00573C13.5219 1.98511 13.6371 2.00301 13.7371 2.0565C13.8371 2.11 13.916 2.1959 13.9607 2.30011C14.0055 2.40432 14.0135 2.52065 13.9834 2.63L12.0634 8.65C12.0068 8.80152 11.9878 8.96452 12.008 9.12501C12.0282 9.28549 12.0871 9.43868 12.1795 9.57143C12.2719 9.70417 12.3952 9.81251 12.5387 9.88716C12.6822 9.96181 12.8417 10.0005 13.0034 10H20.0034C20.1926 9.99935 20.3782 10.0524 20.5385 10.153C20.6987 10.2536 20.8272 10.3976 20.9089 10.5683C20.9905 10.739 21.0221 10.9294 20.9999 11.1173C20.9777 11.3053 20.9026 11.483 20.7834 11.63L10.8834 21.83C10.8091 21.9157 10.708 21.9736 10.5964 21.9943C10.4849 22.0149 10.3697 21.997 10.2697 21.9435C10.1697 21.89 10.0908 21.8041 10.0461 21.6999C10.0013 21.5957 9.99333 21.4794 10.0234 21.37L11.9434 15.35C12 15.1985 12.019 15.0355 11.9988 14.875C11.9786 14.7145 11.9198 14.5613 11.8273 14.4286C11.7349 14.2958 11.6116 14.1875 11.4681 14.1128C11.3246 14.0382 11.1652 13.9995 11.0034 14H4.00341Z\"/>", "send": "<path d=\"M11 13L2 9L22 2L15 22L11 13ZM22 2L11 13\"/>", "droplet": "<path d=\"M12 22C13.8565 22 15.637 21.2625 16.9497 19.9497C18.2625 18.637 19 16.8565 19 15C19 13 18 11.1 16 9.5C14 7.9 12.5 5.5 12 3C11.5 5.5 10 7.9 8 9.5C6 11.1 5 13 5 15C5 16.8565 5.7375 18.637 7.05025 19.9497C8.36301 21.2625 10.1435 22 12 22Z\"/>", "waves": "<path d=\"M2 6C2.6 6.5 3.2 7 4.5 7C7 7 7 5 9.5 5C12.1 5 11.9 7 14.5 7C17 7 17 5 19.5 5C20.8 5 21.4 5.5 22 6M2 12C2.6 12.5 3.2 13 4.5 13C7 13 7 11 9.5 11C12.1 11 11.9 13 14.5 13C17 13 17 11 19.5 11C20.8 11 21.4 11.5 22 12M2 18C2.6 18.5 3.2 19 4.5 19C7 19 7 17 9.5 17C12.1 17 11.9 19 14.5 19C17 19 17 17 19.5 17C20.8 17 21.4 17.5 22 18\"/>", "compass": "<path d=\"M16.24 7.76001L14.436 13.171C14.3378 13.4656 14.1724 13.7333 13.9528 13.9528C13.7333 14.1724 13.4656 14.3378 13.171 14.436L7.76001 16.24L9.56401 10.829C9.66219 10.5344 9.82762 10.2668 10.0472 10.0472C10.2668 9.82762 10.5344 9.66219 10.829 9.56401L16.24 7.76001Z\"/><path d=\"M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z\"/>", "bed": "<path d=\"M2 4V20M2 8H20C20.5304 8 21.0391 8.21071 21.4142 8.58579C21.7893 8.96086 22 9.46957 22 10V20M2 17H22M6 8V17\"/>", "cog": "<path d=\"M12 20C14.1217 20 16.1566 19.1571 17.6569 17.6569C19.1571 16.1566 20 14.1217 20 12C20 9.87827 19.1571 7.84344 17.6569 6.34315C16.1566 4.84285 14.1217 4 12 4M12 20C9.87827 20 7.84344 19.1571 6.34315 17.6569C4.84285 16.1566 4 14.1217 4 12M12 20V22M12 4C9.87827 4 7.84344 4.84285 6.34315 6.34315C4.84285 7.84344 4 9.87827 4 12M12 4V2M4 12H2M14 12C14 12.5304 13.7893 13.0391 13.4142 13.4142C13.0391 13.7893 12.5304 14 12 14C11.4696 14 10.9609 13.7893 10.5858 13.4142C10.2107 13.0391 10 12.5304 10 12C10 11.4696 10.2107 10.9609 10.5858 10.5858C10.9609 10.2107 11.4696 10 12 10C12.5304 10 13.0391 10.2107 13.4142 10.5858C13.7893 10.9609 14 11.4696 14 12ZM14 12H22M17 20.6599L16 18.9299M11 10.2701L7 3.34009M20.6602 17L18.9302 16M3.33984 7L5.06984 8M20.6602 7L18.9302 8M3.33984 17L5.06984 16M17 3.34009L16 5.07009M11 13.73L7 20.66\"/>", "doorc": "<path d=\"M18 20V6C18 5.46957 17.7893 4.96086 17.4142 4.58579C17.0391 4.21071 16.5304 4 16 4H8C7.46957 4 6.96086 4.21071 6.58579 4.58579C6.21071 4.96086 6 5.46957 6 6V20M2 20H22M14 12V12.01\"/>", "dooro": "<path d=\"M13 4H16C16.5304 4 17.0391 4.21071 17.4142 4.58579C17.7893 4.96086 18 5.46957 18 6V20M2 20H5M5 20L11.758 21.689C11.9054 21.7257 12.0592 21.7284 12.2078 21.6968C12.3564 21.6653 12.4958 21.6003 12.6155 21.5068C12.7352 21.4133 12.8321 21.2938 12.8987 21.1573C12.9653 21.0207 13 20.8708 13 20.719V4.56195C12.9998 4.25813 12.9304 3.95735 12.797 3.68437C12.6637 3.41138 12.4699 3.17237 12.2303 2.98547C11.9908 2.79857 11.7118 2.66869 11.4146 2.60571C11.1174 2.54272 10.8098 2.54828 10.515 2.62195L6.515 3.62195C6.08232 3.73011 5.69821 3.97978 5.42371 4.33128C5.1492 4.68279 5.00007 5.11596 5 5.56195V20ZM13 20H22M10 12V12.01\"/>", "plug": "<path d=\"M2 22L5 19M7.5 13.5L10 11M10.5 16.5L13 14M18 3L14 7H20L16 11M6.30003 20.3C6.523 20.5237 6.78794 20.7013 7.07967 20.8224C7.37139 20.9435 7.68416 21.0059 8.00003 21.0059C8.31591 21.0059 8.62867 20.9435 8.9204 20.8224C9.21212 20.7013 9.47706 20.5237 9.70003 20.3L12 18L6.00003 12L3.70003 14.3C3.47629 14.523 3.29876 14.7879 3.17763 15.0796C3.05649 15.3714 2.99414 15.6841 2.99414 16C2.99414 16.3159 3.05649 16.6286 3.17763 16.9204C3.29876 17.2121 3.47629 17.477 3.70003 17.7L6.30003 20.3Z\"/>", "unplug": "<path d=\"M19 5L22 2M2 22L5 19M7.5 13.5L10 11M10.5 16.5L13 14M6.30003 20.3C6.523 20.5237 6.78794 20.7013 7.07967 20.8224C7.37139 20.9435 7.68416 21.0059 8.00003 21.0059C8.31591 21.0059 8.62867 20.9435 8.9204 20.8224C9.21212 20.7013 9.47706 20.5237 9.70003 20.3L12 18L6.00003 12L3.70003 14.3C3.47629 14.523 3.29876 14.7879 3.17763 15.0796C3.05649 15.3714 2.99414 15.6841 2.99414 16C2.99414 16.3159 3.05649 16.6286 3.17763 16.9204C3.29876 17.2121 3.47629 17.477 3.70003 17.7L6.30003 20.3ZM12 6.00003L18 12L20.3 9.70003C20.5237 9.47706 20.7013 9.21212 20.8224 8.9204C20.9435 8.62867 21.0059 8.31591 21.0059 8.00003C21.0059 7.68416 20.9435 7.37139 20.8224 7.07967C20.7013 6.78794 20.5237 6.523 20.3 6.30003L17.7 3.70003C17.477 3.47629 17.2121 3.29876 16.9204 3.17763C16.6286 3.05649 16.3159 2.99414 16 2.99414C15.6841 2.99414 15.3714 3.05649 15.0796 3.17763C14.7879 3.29876 14.523 3.47629 14.3 3.70003L12 6.00003Z\"/>", "batlow": "<path d=\"M22 11V13M6 11V13M4 7H16C17.1046 7 18 7.89543 18 9V15C18 16.1046 17.1046 17 16 17H4C2.89543 17 2 16.1046 2 15V9C2 7.89543 2.89543 7 4 7Z\"/>", "batwarn": "<path d=\"M14 7H16C16.5304 7 17.0391 7.21071 17.4142 7.58579C17.7893 7.96086 18 8.46957 18 9V15C18 16 17 17 16 17H14M6 7H4C3.46957 7 2.96086 7.21071 2.58579 7.58579C2.21071 7.96086 2 8.46957 2 9V15C2 16 3 17 4 17H6M22 11V13M10 7V13M10 17V17.01\"/>", "batfull": "<path d=\"M22 11V13M6 11V13M10 11V13M14 11V13M4 7H16C17.1046 7 18 7.89543 18 9V15C18 16.1046 17.1046 17 16 17H4C2.89543 17 2 16.1046 2 15V9C2 7.89543 2.89543 7 4 7Z\"/>", "batmed": "<path d=\"M22 11V13M6 11V13M10 11V13M4 7H16C17.1046 7 18 7.89543 18 9V15C18 16.1046 17.1046 17 16 17H4C2.89543 17 2 16.1046 2 15V9C2 7.89543 2.89543 7 4 7Z\"/>", "sun": "<path d=\"M12 2V4M12 20V22M4.93018 4.92993L6.34018 6.33993M17.6602 17.6599L19.0702 19.0699M2 12H4M20 12H22M6.34018 17.6599L4.93018 19.0699M19.0702 4.92993L17.6602 6.33993M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z\"/>", "sundim": "<path d=\"M12 4H12.01M20 12H20.01M12 20H12.01M4 12H4.01M17.6572 6.34302H17.6672M17.6572 17.657H17.6672M6.34277 17.657H6.35277M6.34277 6.34302H6.35277M16 12C16 14.2091 14.2091 16 12 16C9.79086 16 8 14.2091 8 12C8 9.79086 9.79086 8 12 8C14.2091 8 16 9.79086 16 12Z\"/>", "flame": "<path d=\"M8.5 14.5C9.16304 14.5 9.79893 14.2366 10.2678 13.7678C10.7366 13.2989 11 12.663 11 12C11 10.62 10.5 10 10 9C8.928 6.857 9.776 4.946 12 3C12.5 5.5 14 7.9 16 9.5C18 11.1 19 13 19 15C19 15.9193 18.8189 16.8295 18.4672 17.6788C18.1154 18.5281 17.5998 19.2997 16.9497 19.9497C16.2997 20.5998 15.5281 21.1154 14.6788 21.4672C13.8295 21.8189 12.9193 22 12 22C11.0807 22 10.1705 21.8189 9.32122 21.4672C8.47194 21.1154 7.70026 20.5998 7.05025 19.9497C6.40024 19.2997 5.88463 18.5281 5.53284 17.6788C5.18106 16.8295 5 15.9193 5 15C5 13.847 5.433 12.706 6 12C6 12.663 6.26339 13.2989 6.73223 13.7678C7.20107 14.2366 7.83696 14.5 8.5 14.5Z\"/>", "person": "<path d=\"M9 20L12 14M12 14L15 20M12 14V10M6 8L12 10M12 10L18 8M13 5C13 5.55228 12.5523 6 12 6C11.4477 6 11 5.55228 11 5C11 4.44772 11.4477 4 12 4C12.5523 4 13 4.44772 13 5Z\"/>", "fuel": "<path d=\"M3 22H15M4 9H14M14 22V4C14 3.46957 13.7893 2.96086 13.4142 2.58579C13.0391 2.21071 12.5304 2 12 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V22M14 13H16C16.5304 13 17.0391 13.2107 17.4142 13.5858C17.7893 13.9609 18 14.4696 18 15V17C18 17.5304 18.2107 18.0391 18.5858 18.4142C18.9609 18.7893 19.4696 19 20 19C20.5304 19 21.0391 18.7893 21.4142 18.4142C21.7893 18.0391 22 17.5304 22 17V9.83C22.0002 9.56609 21.9482 9.30474 21.8469 9.06103C21.7457 8.81732 21.5972 8.59606 21.41 8.41L18 5\"/>", "gauge": "<path d=\"M12 14L16 10M3.34 19C2.46222 17.4798 2.00007 15.7553 2 13.9999C1.99993 12.2445 2.46195 10.52 3.33962 8.99973C4.21729 7.47948 5.47967 6.21705 6.99989 5.33932C8.52011 4.4616 10.2446 3.99951 12 3.99951C13.7554 3.99951 15.4799 4.4616 17.0001 5.33932C18.5203 6.21705 19.7827 7.47948 20.6604 8.99973C21.538 10.52 22.0001 12.2445 22 13.9999C21.9999 15.7553 21.5378 17.4798 20.66 19\"/>", "thermo": "<path d=\"M14 4V14.54C14.7626 14.9803 15.3586 15.6599 15.6955 16.4734C16.0325 17.2869 16.0916 18.1888 15.8637 19.0394C15.6358 19.8899 15.1336 20.6415 14.435 21.1775C13.7365 21.7136 12.8805 22.0041 12 22.0041C11.1195 22.0041 10.2635 21.7136 9.56496 21.1775C8.86638 20.6415 8.3642 19.8899 8.1363 19.0394C7.9084 18.1888 7.96752 17.2869 8.30448 16.4734C8.64145 15.6599 9.23743 14.9803 10 14.54V4C10 3.46957 10.2107 2.96086 10.5858 2.58579C10.9609 2.21071 11.4696 2 12 2C12.5304 2 13.0391 2.21071 13.4142 2.58579C13.7893 2.96086 14 3.46957 14 4Z\"/>", "shield": "<path d=\"M9 12L11 14L15 10M20 13C20 18 16.5 20.5 12.34 21.95C12.1222 22.0238 11.8855 22.0202 11.67 21.94C7.5 20.5 4 18 4 13V5.99996C4 5.73474 4.10536 5.48039 4.29289 5.29285C4.48043 5.10532 4.73478 4.99996 5 4.99996C7 4.99996 9.5 3.79996 11.24 2.27996C11.4519 2.09896 11.7214 1.99951 12 1.99951C12.2786 1.99951 12.5481 2.09896 12.76 2.27996C14.51 3.80996 17 4.99996 19 4.99996C19.2652 4.99996 19.5196 5.10532 19.7071 5.29285C19.8946 5.48039 20 5.73474 20 5.99996V13Z\"/>"};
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
  role:(()=>{try{const u=localStorage.getItem('sp-user')||'directeur';return u==='directeur'?(localStorage.getItem('sp-role')||'directeur'):u}catch(e){return 'directeur'}})(),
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
  S.boats.forEach(b=>{devicesOf(b.id).forEach(d=>{if(d.s[0]!=='ok')out.push({b,d,sev:d.s[0],txt:d.s[1],val:d.main(V[b.id]),since:(V[b.id].since||{})[d.k]||''})})});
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
  {h:'capteurs',l:'Capteurs',i:'pulse',cnt:()=>typeof kOpenNow==='function'?kOpenNow().length:alerts().length,nw:true},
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
  }).join('')+`<div class="nav-sec">Aide</div><a href="#" data-guide>${ic('book',22,1.6)}Guide et nouveautés${typeof tKey==='function'&&tKey('sp-news-seen')!==TOURS.nouveautes.ver?`<span class="nw">${NEW}</span>`:''}</a>`;
  const ro=roleOf(S.role);
  const P=PEOPLE[S.user];
  document.getElementById('me').innerHTML=`${ic('user',20)}<span style="min-width:0">${P.n}<span class="muted" style="display:block;font-size:12.5px;font-weight:400">${P.t}${S.user==='directeur'&&S.role!=='directeur'?` · voit la vue ${ro.l.toLowerCase()}`:''}</span></span>`;
}
const PEOPLE={directeur:{n:'Laurine G.',t:'Directrice de concession'},commercial:{n:'Hugo M.',t:'Commercial'},technicien:{n:'Sami B.',t:'Technicien'},atelier:{n:'Marc D.',t:'Chef d’atelier'}};
const roleTabs=()=>S.user!=='directeur'?'':`<div class="roles" role="group" aria-label="Voir comme"><span class="roles-l">Voir comme</span>${ROLES.map(r=>`<button data-role="${r.id}" aria-pressed="${S.role===r.id}">${ic(r.i,16,1.8)}${r.l}</button>`).join('')}</div>`;
function setUser(u){S.user=u;S.role=u;try{localStorage.setItem('sp-user',u);localStorage.setItem('sp-role',u)}catch(_){}if(typeof renderTop==='function')renderTop();render();if(typeof kAssignNotice==='function')kAssignNotice();}
const kpi=(l,v,s,st='')=>`<section class="card kpi ${st?'is-'+st:''}"><small>${l}</small><b>${v}</b><span class="s">${s}</span></section>`;
const stChip=s=>s==='crit'?`<span class="sc-badge b-crit">${ic('alert',14)} Alerte</span>`:s==='warn'?`<span class="sc-badge b-warn">${ic('alert',14)} À surveiller</span>`:s==='off'?`<span class="sc-badge b-none">${ic('wifi',14)} Pas de données</span>`:`<span class="sc-badge b-ok">${ic('check',14)} OK</span>`;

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
    </div><div class="card-b" style="padding-top:6px">${body}</div></section>`;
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
  else if(k==='carb'||k==='eau'||k==='noires'){L.liq=cl(v[k]);L.lc=LIQ[k];L.icon=k==='carb'?'fuel':'droplet';}
  else if(k==='cale'){L.liq=v.cale?45:0;L.lc=LIQ.cale;L.icon='waves';}
  else if(k==='porte')L.icon=v.porte?'dooro':'doorc';
  else if(k==='mvt')L.icon=v.mvt?'person':'shield';
  else if(k==='fumee')L.icon=v.fumee?'flame':'shield';
  else if(k==='hum'){L.p=cl(v.hum);L.icon='droplet';}
  else if(k==='gsm'){L.p=cl(v.gsm/5*100);L.icon='wifi';}
  else if(k==='hubB'){L.p=cl(v.hubB);L.icon=v.hubB>66?'batfull':v.hubB>33?'batmed':'batlow';}
  else if(k==='sat'){L.p=cl(v.sat/12*100);L.icon='compass';}
  else if(k==='tc'){L.p=cl((v.tc+5)/40*100);L.icon='thermo';}
  else if(k==='pres'){L.mark=Math.max(0,Math.min(1,(v.pres-980)/60));L.icon='gauge';}
  return L;
}
let _dotN=0;
/* Éléments SVG centrés en 0,0 (rayon r) : réutilisés par le plan et par les listes */
function dotG(L,st,r,icon){
  const c=STC[st]||STC.none,id='dq'+(++_dotN),ri=r-2,is=Math.round(r*1.05);
  let g=`<circle class="ring" r="${r}" style="stroke:${L.p<100||L.mark!=null?'var(--line)':c}"/>`;
  if(L.liq!=null&&L.liq>0){const y=ri-2*ri*L.liq/100,w=ri/2;
    g+=`<clipPath id="${id}"><circle r="${ri}"/></clipPath><path clip-path="url(#${id})" class="liq" style="fill:${L.lc}" d="M${-ri},${y} q${w/2},-2 ${w},0 t${w},0 t${w},0 t${w},0 V${ri} H${-ri} Z"/>`;}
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
  if(!v)return `<div class="blk offline"><div class="medal">${ic('wifi',28,1.6)}</div><div style="flex:1;min-width:200px"><b>${esc(b.name)} n’envoie pas encore de données</b><div class="muted">${NOBOX[b.id]}</div></div>${b.steps?`<button class="btn btn-out btn-sm" data-ftab="suivi">Voir la mise en service</button>`:''}</div>`;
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
const SHORT={battS:['Batt. service','V'],battM:['Batt. moteur','V'],quai:['Prise de quai',''],eh:['Révision dans',''],cale:['Cale',''],porte:['Porte',''],mvt:['Mouvement',''],hum:['Humidité',''],carb:['Carburant',''],noires:['Eaux noires',''],gsm:['Réseau',''],eau:['Eau douce',''],pres:['Pression','hPa'],fumee:['Fumée',''],sol:['Solaire','']};
function cellVal(k,v){
  switch(k){case'battS':return nf(v.battS,1);case'battM':return nf(v.battM,1);case'quai':return v.quai?'Branché':'Coupé';case'eh':return (v.next-v.eh)+' h';case'cale':return v.cale?'Eau':'Sec';
  case'porte':return v.porte?'Ouverte':'Fermée';case'mvt':return v.mvt?'Oui':'Non';case'hum':return nf(v.hum)+' %';case'carb':return v.carb+' %';case'noires':return v.noires+' %';case'gsm':return v.gsm+'/5';default:return DEV.find(d=>d.k===k).main(v)}
}
/* ======================= Kix · Assistant IA (prototype) =======================
   Un agent qui lit les courbes de chaque bateau et propose quoi faire. Dans le prototype, ce sont des règles simples
   sur les mêmes données que les courbes ; dans l'app, ce serait un modèle qui analyse l'historique. */
const AIC={};S.aiHide={};
const AIP={crit:0,warn:1,info:2};
const aiList=id=>aiFor(id).filter(s=>!S.aiHide[id+'|'+s.type]);
function aiFor(id){
  if(AIC[id])return AIC[id];
  const out=REALS[id]?aiReal(id):V[id]?aiSample(id):[];
  out.sort((a,b)=>AIP[a.lvl]-AIP[b.lvl]);
  return AIC[id]=out;
}
function aiTarget(k){const t=sensorTarget(k);return {fam:t.fam,x:t.x}}
/* Bateaux d'exemple : courbes de 7 jours et dernières valeurs */
function aiSample(id){
  const v=V[id],s=serOf(id),n=s.batt.length-1,out=[];
  if(v.battS<12.2&&n>=24){const drop=s.batt[n-24]-s.batt[n];
    if(drop>=.3)out.push({type:'battdrop',g:'Batterie qui se vide : appeler le client',lvl:v.battS<11.8?'crit':'warn',k:'battS',msg:true,
      t:'Appeler le client : la batterie se vide',
      d:`La batterie de service est à ${nf(v.battS,1)} V et perd ${nf(drop,1)} V en 24 h${v.quai===false?`, depuis que la prise de quai est débranchée (${(v.since&&v.since.quai)||'récemment'})`:''}. Sous 11,8 V, la pompe de cale peut s’arrêter.`});}
  if(v.soh<70){let low=99;for(let i=0;i<=n;i++){const h=i%24;if(h>=2&&h<=6)low=Math.min(low,s.batt[i])}
    out.push({type:'battworn',g:'Batteries usées à remplacer',lvl:'warn',k:'battS',msg:true,
      t:'Batterie usée à remplacer',
      d:`Santé de la batterie de service : ${v.soh} %. Chaque nuit, la tension descend jusqu’à ${nf(low,1)} V : elle ne tient plus la charge. À remplacer avant l’hiver.`});}
  if(v.hum>75){const up=s.hum[n]-s.hum[0];
    out.push({type:'hum',g:'Cabines trop humides',lvl:'warn',k:'hum',msg:true,
      t:'Cabine trop humide',
      d:`Humidité de la cabine : ${nf(v.hum)} %${up>=3?`, en hausse de ${nf(up)} points en 7 jours`:''} (cabine à ${v.tc} °C). Au-dessus de 75 %, la moisissure apparaît, surtout l’hiver.`});}
  if(v.next!=null&&v.eh!=null&&v.next-v.eh<=10){let run=0;for(let t=H0;t<=HNOW;t++)if(outing(id,t)===1)run++;
    const left=v.next-v.eh,weeks=run?Math.max(1,Math.round(left/run)):0;
    out.push({type:'service',g:'Révisions moteur à planifier',lvl:'warn',k:'eh',msg:true,
      t:'Planifier la révision moteur',
      d:`Plus que ${left} h moteur avant la révision des ${nf(v.next)} h. ${run?`Le moteur a tourné ${run} h ces 7 derniers jours : la révision tombe dans ${weeks} semaine${weeks>1?'s':''} environ.`:'Le bateau n’est pas sorti cette semaine : la faire à l’hivernage.'}`});}
  if(v.gsm<=1)out.push({type:'net',g:'Boîtiers mal captés : vérifier l’antenne',lvl:'warn',k:'gsm',
      t:'Vérifier l’antenne du boîtier',
      d:`Plus qu’une barre de réseau ${(v.since&&v.since.gsm)||'depuis plusieurs heures'} : les valeurs arrivent en retard (dernier envoi ${v.lastSeen}). Souvent un boîtier mal placé ou une antenne débranchée.`});
  if(v.noires>80)out.push({type:'black',g:'Eaux noires à vidanger',lvl:'info',k:'noires',msg:true,
      t:'Prévoir une vidange des eaux noires',
      d:`Réservoir à ${v.noires} % : à vider au port avant la prochaine sortie.`});
  return out.map(x=>({...x,...aiTarget(x.k)}));
}
/* Bateaux « DR » : historique réel (un relevé par jour puis par heure) */
/* Capteurs qui ne remontent que moteur en marche (les batteries moteur, elles, remontent toujours) */
const AI_RUN=/Engine Hours|Engine Speed|Engine Temperature|Oil Pressure|Fuel Rate/,AI_ENGINE=/Engine Hours|Engine Speed|Engine Temperature|Oil Pressure|Fuel Rate|Fuel Level/;
function aiReal(id){
  const H=RHIST[id];if(!H)return [];
  const rows=realRows(id);rows.forEach(r=>rRow(r,false));
  const DAY=86400,out=[];
  const lastOf=r=>Math.max(...r.ids.map(i=>{const P=H[i];return P&&P.length?P[P.length-1][0]:0}));
  const end=Math.max(...rows.map(lastOf));
  const dm=ts=>{const d=new Date(ts*1000);return String(d.getUTCDate()).padStart(2,'0')+'/'+String(d.getUTCMonth()+1).padStart(2,'0')};
  /* moteurs à l'arrêt depuis plus d'une semaine : les capteurs moteur se taisent, c'est normal */
  const eng=rows.filter(r=>AI_RUN.test(r.raw)&&lastOf(r));
  if(eng.length){const le=Math.max(...eng.map(lastOf));
    if(end-le>7*DAY){const hr=eng.filter(r=>r.mt==='time_hours'&&r.vals.length).map(r=>r.vals[0]),ref=eng.find(r=>r.mt==='time_hours')||eng[0];
      out.push({type:'winter',g:'Moteurs à l’arrêt : préparer l’hivernage',lvl:'info',x:ref.key,fam:ref.fam,
        t:'Préparer l’hivernage',
        d:`Les moteurs n’ont pas tourné depuis le ${dm(le)}${hr.length?` (${nf(Math.max(...hr))} h au compteur)`:''} : bon moment pour prévoir l’entretien d’hiver et l’hivernage.`});}}
  /* capteurs muets (hors moteur), regroupés par date du dernier relevé */
  const silent={};
  rows.filter(r=>!AI_ENGINE.test(r.raw)).forEach(r=>{const l=lastOf(r);if(l&&end-l>7*DAY){const d=dm(l);(silent[d]=silent[d]||{ts:l,rs:[]}).rs.push(r)}});
  const G=Object.values(silent).sort((a,b)=>b.rs.length-a.rs.length);
  if(G.length){const rs=G.flatMap(g=>g.rs),stale=rs.filter(r=>r.st==='crit'||r.st==='warn'),n=rs.reduce((a,r)=>a+r.ids.length,0),ref=stale[0]||rs[0];
    const parts=G.map(g=>{const names=[...new Set(g.rs.map(r=>r.n.replace(/ d+$/,'').toLowerCase()))];return `depuis le ${dm(g.ts)} : ${names.slice(0,4).join(', ')}${names.length>4?'…':''}`});
    out.push({type:'silent',g:'Capteurs qui ne répondent plus',lvl:stale.length?'warn':'info',x:ref.key,fam:ref.fam,
      t:`${n} capteur${n>1?'s':''} muet${n>1?'s':''}`,
      d:`Plus aucun relevé ${parts.join(' ; ')}.${stale.length?` ${stale.length>1?'Les alertes':'L’alerte'} de ${stale.slice(0,2).map(r=>r.n.toLowerCase()).join(' et ')} ${stale.length>1?'sont anciennes':'est ancienne'}.`:''} Vérifier l’alimentation et la connexion de ces capteurs.`});}
  /* valeur figée qui déclenche une alerte : fausse alarme probable */
  rows.forEach(r=>{if(r.st!=='crit'&&r.st!=='warn')return;const P=r.ids.flatMap(i=>H[i]||[]);if(P.length<30||new Set(P.map(p=>p[1])).size!==1)return;
    out.push({type:'stuck'+r.key,g:'Fausses alarmes : capteurs à exclure',lvl:'info',x:r.key,fam:r.fam,
      t:'Exclure un capteur des alertes',
      d:`« ${r.n} » affiche « ${r.val} » sur les ${P.length} relevés depuis le ${dm(P[0][0])}, alors que le boîtier envoie bien ses données : capteur inutilisé ou mal configuré. Le retirer des alertes évite une fausse alarme.`});});
  /* tension en baisse sur le dernier mois */
  rows.filter(r=>r.mt==='voltage_volts'&&end-lastOf(r)<DAY).forEach(r=>{const P=H[r.ids[0]]||[];
    const avg=(a,b)=>{const v=P.filter(p=>p[0]>end-a*DAY&&p[0]<=end-b*DAY).map(p=>p[1]);return v.length?v.reduce((x,y)=>x+y,0)/v.length:null};
    const w=avg(7,0),m=avg(37,7);if(w==null||m==null||m-w<(w>18?.5:.25))return;
    out.push({type:'volt'+r.key,g:'Batteries qui faiblissent',lvl:'warn',x:r.key,fam:r.fam,
      t:'Contrôler une batterie qui faiblit',
      d:`${r.n} : ${nf(w,1)} V en moyenne cette semaine contre ${nf(m,1)} V le mois d’avant. Batterie fatiguée ou chargeur à vérifier.`});});
  return out;
}
/* ======================= Kix v3 · Capteurs : le tableau de bord de la concession =======================
   Une question par bateau : qu'est-ce que je fais, où est le bateau, qui j'appelle ou qui j'envoie.
   - Où est chaque bateau (au port, en mer, au parc, en stock) et où vit son client.
     Sites, ports, positions et villes sont inventés pour le prototype (le vrai Seanapps Pro connaît
     la position, l'état « amarré / en navigation », le port d'attache et l'adresse du client).
   - Une action conseillée par situation, avec les contacts sur place que la concession saisit.
   - « Je m'en occupe » puis « Fait », pour qu'une alerte ne soit pas traitée deux fois.
   - L'assistant prépare la journée : urgences d'abord, puis la tournée par site, puis ce qu'il faut anticiper. */
I.list='<path d="M8 6H21M8 12H21M8 18H21M3 6H3.01M3 12H3.01M3 18H3.01"/>';
I.pin='<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>';
I.anchor='<path d="M12 22V8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/><circle cx="12" cy="5" r="3"/>';
I.nav='<polygon points="3 11 22 2 13 21 11 13 3 11"/>';
I.map='<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>';
I.wrench='<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>';

/* ---------- Sites de la concession, ports, contacts sur place (données d'exemple) ---------- */
const KSITES=[
  {id:'sg',n:'Saint-Gilles-Croix-de-Vie',c:'Saint-Gilles',lat:46.703,lon:-1.931,tel:'02 61 91 12 40'},
  {id:'so',n:'Les Sables-d’Olonne',c:'Les Sables',lat:46.512,lon:-1.768,tel:'02 61 91 23 51'},
  {id:'lr',n:'La Rochelle',c:'La Rochelle',lat:46.156,lon:-1.148,tel:'05 36 49 12 30'}
];
const KPORTS=[
  {id:'stg',n:'Port de Saint-Gilles-Croix-de-Vie',c:'Saint-Gilles',site:'sg',lat:46.6946,lon:-1.9448},
  {id:'pyeu',n:'Port-Joinville, île d’Yeu',c:'Port-Joinville',site:'sg',lat:46.7262,lon:-2.3484},
  {id:'her',n:'Port de l’Herbaudière, Noirmoutier',c:'L’Herbaudière',site:'sg',lat:47.0224,lon:-2.2988},
  {id:'olo',n:'Port Olona, Les Sables-d’Olonne',c:'Port Olona',site:'so',lat:46.5031,lon:-1.7946},
  {id:'bou',n:'Port Bourgenay, Talmont',c:'Bourgenay',site:'so',lat:46.4467,lon:-1.6743},
  {id:'min',n:'Port des Minimes, La Rochelle',c:'Les Minimes',site:'lr',lat:46.1431,lon:-1.1688},
  {id:'smr',n:'Port de Saint-Martin-de-Ré',c:'Saint-Martin',site:'lr',lat:46.2046,lon:-1.3652}
];
/* Numéros fictifs (plages réservées à la fiction) */
const KCONTACTS0={
  stg:[{t:'capitainerie',n:'Capitainerie de Saint-Gilles',tel:'02 61 91 30 83'},{t:'pontonnier',n:'Yann, pontonnier',tel:'06 39 98 48 77'},{t:'conciergerie',n:'Mer & Services',tel:'06 39 98 22 41'}],
  olo:[{t:'capitainerie',n:'Capitainerie Port Olona',tel:'02 61 91 51 16'},{t:'pontonnier',n:'Céline, pontonnière',tel:'06 39 98 61 03'}],
  min:[{t:'capitainerie',n:'Capitainerie des Minimes',tel:'05 36 49 41 20'},{t:'conciergerie',n:'Ré Nautic Services',tel:'06 39 98 18 52'}],
  smr:[{t:'capitainerie',n:'Capitainerie de Saint-Martin',tel:'05 36 49 21 00'}]
};
const KCTYPES={capitainerie:'Capitainerie',pontonnier:'Pontonnier',conciergerie:'Conciergerie',autre:'Autre'};
S.kc=(()=>{try{const j=JSON.parse(localStorage.getItem('sp-kix-contacts')||'null');if(j&&typeof j==='object')return j}catch(e){}return JSON.parse(JSON.stringify(KCONTACTS0))})();
function kSaveContacts(){try{localStorage.setItem('sp-kix-contacts',JSON.stringify(S.kc))}catch(e){}}
/* « Capitainerie · Capitainerie de Saint-Gilles » devient « Capitainerie de Saint-Gilles » */
const kNorm=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const kCtLabel=c=>{const t=KCTYPES[c.t]||'',n=c.n||'';return !t||kNorm(n).includes(kNorm(t).slice(0,-2))?n:`${t} · ${n}`};
const kContacts=pid=>(S.kc[pid]||[]).filter(c=>c.tel||c.n);

const KCITIES={nantes:['Nantes',47.218,-1.554],paris:['Paris',48.857,2.352],laroche:['La Roche-sur-Yon',46.670,-1.426],sables:['Les Sables-d’Olonne',46.497,-1.783],stgilles:['Saint-Gilles-Croix-de-Vie',46.697,-1.946],rochelle:['La Rochelle',46.160,-1.151],bordeaux:['Bordeaux',44.838,-0.579],angers:['Angers',47.478,-0.563],cholet:['Cholet',47.060,-0.879],niort:['Niort',46.323,-0.459],challans:['Challans',46.846,-1.878],rennes:['Rennes',48.117,-1.678],lyon:['Lyon',45.764,4.836],talmont:['Talmont-Saint-Hilaire',46.467,-1.617],rochefort:['Rochefort',45.942,-0.958]};
const KCITY_ORDER=['nantes','laroche','sables','stgilles','rochelle','angers','cholet','niort','challans','paris','rennes','talmont','rochefort','bordeaux','lyon'];
const KSEA={yeu:['au large de l’île d’Yeu',46.665,-2.185,250],bourgneuf:['dans la baie de Bourgneuf',47.005,-2.115,320],breton:['dans le pertuis Breton',46.262,-1.425,290],sables:['au large des Sables-d’Olonne',46.452,-1.905,200]};
/* Emplacement des bateaux de l'histoire ; les autres sont répartis dans les ports */
const KLOC0={
  b1:{k:'parc',site:'sg'},b5:{k:'parc',site:'so'},
  b2:{k:'port',p:'stg',berth:'ponton B, place 12',city:'nantes'},
  b3:{k:'port',p:'olo',berth:'ponton D, place 4',city:'sables'},
  b4:{k:'port',p:'pyeu',berth:'ponton visiteurs, place 7',city:'paris'},
  b6:{k:'port',p:'min',berth:'ponton F, place 31',city:'bordeaux'},
  b7:{k:'port',p:'smr',berth:'bassin à flot, place 2',city:'rochelle'},
  g15:{k:'mer',z:'yeu',p:'stg',city:'challans'},
  g12:{k:'mer',z:'sables',p:'olo',city:'laroche'},
  g27:{k:'mer',z:'bourgneuf',p:'her',city:'nantes'},
  g30:{k:'mer',z:'breton',p:'smr',city:'rochelle'},
  g23:{k:'parc',site:'lr',city:'niort'},
  r1:{k:'port',p:'her',berth:'ponton C, place 9'},r2:{k:'port',p:'olo',berth:'ponton A, place 22'},r3:{k:'port',p:'min',berth:'ponton H, place 5'},r4:{k:'port',p:'bou',berth:'ponton B, place 3'},r5:{k:'port',p:'stg',berth:'ponton E, place 14'}
};
/* Deux situations de plus pour la démo : un bateau qui prend l'eau en mer, un bateau en hivernage au parc dont la batterie se vide */
if(V.g15){V.g15.cale=true;V.g15.since.cale='depuis 14 h 20';}
if(V.g23){const s=serOf('g23'),n=s.batt.length;for(let i=n-30;i<n;i++)s.batt[i]-=(i-(n-30))*.019;
  V.g23.battS=last(s.batt);V.g23.soc=31;V.g23.quai=false;V.g23.since.battS='depuis hier 17 h';V.g23.since.quai='depuis la sortie de l’eau';}

function kDist(a,b){const R=6371,r=x=>x*Math.PI/180,dl=r(b.lat-a.lat),dn=r(b.lon-a.lon),h=Math.sin(dl/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(dn/2)**2;return Math.round(2*R*Math.asin(Math.sqrt(h)))}
const KLOCC={};
/* Où est le bateau, son site, et où vit son client */
function kLoc(id){
  if(KLOCC[id])return KLOCC[id];
  const b=boat(id)||{},s=seedOf(id),o=KLOC0[id]||{},jit=(n,k)=>((seedOf(id+k)%1000)/1000-.5)*n;
  let k=o.k;
  if(!k)k=b.status==='En stock'?'stock':b.status==='Mise en service'?'parc':'port';
  const port=KPORTS.find(p=>p.id===(o.p||KPORTS[s%KPORTS.length].id));
  let site=KSITES.find(x=>x.id===(o.site||port.site)),lat,lon,zone='',heading=0,berth=o.berth||'';
  if(k==='port'){lat=port.lat+jit(.004,'a');lon=port.lon+jit(.006,'b');if(!berth)berth=`ponton ${'ABCDEFGH'[s%8]}, place ${1+s%40}`;}
  else if(k==='mer'){const z=KSEA[o.z||'yeu'];zone=z[0];lat=z[1]+jit(.03,'a');lon=z[2]+jit(.05,'b');heading=z[3];}
  else{if(!o.site)site=KSITES[s%KSITES.length];lat=site.lat+jit(.003,'a');lon=site.lon+jit(.004,'b');}
  const known=b.owner&&b.owner!=='—'&&!b.real;
  const ck=known?(o.city||KCITY_ORDER[(s*7)%KCITY_ORDER.length]):null,cc=ck?KCITIES[ck]:null;
  const city=cc?{n:cc[0],lat:cc[1],lon:cc[2]}:null;
  const tel=known?`06 39 98 ${String(10+s%89).padStart(2,'0')} ${String(10+(s*3)%89).padStart(2,'0')}`:'';
  return KLOCC[id]={k,port,site,lat,lon,zone,heading,berth,city,tel,dist:city?kDist(city,{lat,lon}):null,client:known?clientName(b):''};
}
const kFar=L=>!L.city||L.dist>30;
function kWhere(L,short){
  if(L.k==='mer')return `En navigation ${L.zone}${short?'':' · client à bord'}`;
  if(L.k==='parc')return `Au parc de la concession · ${L.site.c}`;
  if(L.k==='stock')return `En stock · site ${kDeS(L.site.c)}`;
  return short?L.port.n:`Au ${L.port.n.replace(/^Port /,'port ')}${L.berth?' · '+L.berth:''}`;
}
const kClientTxt=L=>L.client?`${L.client} · ${L.city.n}${L.k==='mer'?' · à bord':L.dist!=null?` (${L.dist} km du bateau)`:''}`:'Client non renseigné';

/* ---------- Problèmes : ce qu'il faut faire maintenant, et ce qu'il faut anticiper ---------- */
const KPB={
  cale:{t:'Eau dans la cale',g:'vérifier la cale et les pompes',sea:'vérifie la cale et les pompes, et rentre au port',safety:1,o:1},
  fumee:{t:'Fumée détectée à bord',g:'aller voir le bateau tout de suite',sea:'coupe le moteur et cherche l’origine de la fumée',safety:1,o:2},
  mvt:{t:'Présence à bord d’un bateau inoccupé',g:'vérifier qui est à bord',safety:1,o:3},
  porte:{t:'Porte de cabine ouverte',g:'vérifier que le bateau est bien fermé',safety:1,o:5},
  battS:{t:'Batterie de service qui se vide',g:'rebrancher la prise de quai et vérifier la charge',o:4},
  quai:{t:'Prise de quai débranchée',g:'rebrancher la prise de quai',o:6},
  battM:{t:'Batterie moteur faible',g:'mettre la batterie moteur en charge',o:7},
  gsm:{t:'Boîtier mal capté, données en retard',g:'vérifier l’antenne et l’emplacement du boîtier',o:8}
};
const KNOW=Object.keys(KPB);
/* Les capteurs « à faire maintenant » d'un bateau d'exemple (batterie usée : à anticiper) */
function kNowDevs(id){
  const v=V[id];if(!v)return [];const L=kLoc(id);
  return devicesOf(id).filter(d=>d.s[0]!=='ok'&&KNOW.includes(d.k))
    .filter(d=>!(L.k==='mer'&&(d.k==='porte'||d.k==='mvt')))
    .filter(d=>!(d.k==='battS'&&d.s[0]==='warn'&&v.battS>=12.2))
    .sort((a,b)=>RANK[a.s[0]]-RANK[b.s[0]]||KPB[a.k].o-KPB[b.k].o);
}
/* Le problème en clair, sa cause probable et depuis quand */
function kDiag(id,d,L){
  const v=V[id],since=k=>(v.since||{})[k]||'';
  if(d.k==='battS'){const t=v.battS<11.8?'Batterie presque vide':'Batterie de service qui se vide';
    const why=v.quai===false?(L.k==='parc'?`Le bateau n’est plus branché au secteur ${since('quai')} : la batterie de service est à ${nf(v.battS,1)} V et baisse.`:`La prise de quai est débranchée ${since('quai')} : la batterie de service est à ${nf(v.battS,1)} V et baisse.`):`Batterie de service à ${nf(v.battS,1)} V ${since('battS')}.`;
    return {t,why:why+(v.battS<11.8?' Sous 11,8 V, la pompe de cale peut s’arrêter.':'')};}
  if(d.k==='quai')return {t:KPB.quai.t,why:`Le bateau ne reçoit plus le courant du ponton ${since('quai')} : les batteries se vident.`};
  if(d.k==='gsm')return {t:KPB.gsm.t,why:`Une seule barre de réseau ${since('gsm')||'depuis plusieurs heures'} : dernier envoi ${v.lastSeen}. Les autres valeurs du bateau sont peut-être anciennes.`};
  if(d.k==='cale')return {t:KPB.cale.t,why:`Le capteur de cale détecte de l’eau ${since('cale')} : possible voie d’eau${L.k==='mer'?' pendant la navigation':''}.`};
  if(d.k==='fumee')return {t:KPB.fumee.t,why:'Le détecteur de fumée s’est déclenché.'};
  if(d.k==='mvt')return {t:KPB.mvt.t,why:'Le détecteur de mouvement a vu quelqu’un alors que le bateau est au port et le client absent.'};
  if(d.k==='porte')return {t:KPB.porte.t,why:'La porte de cabine est ouverte alors que le bateau est inoccupé.'};
  if(d.k==='battM')return {t:KPB.battM.t,why:`Batterie moteur à ${nf(v.battM,1)} V : le moteur risque de ne pas démarrer.`};
  return {t:KPB[d.k].t,why:d.s[1]};
}
/* L'action conseillée selon l'endroit où sont le bateau et le client */
function kAdvice(id,L,pb,kind){
  const cs=kContacts(L.port&&L.k==='port'?L.port.id:''),g=pb.g||'aller voir le bateau';
  if(L.k==='mer'){
    if(pb.safety&&kind==='now')return {type:'callClient',main:`Appeler le client tout de suite`,adv:`Le bateau navigue et ${L.client||'le client'} est à bord : appelez-le maintenant pour qu’il ${pb.sea||'vérifie la situation à bord'}.`,contacts:[]};
    return {type:'msgReturn',main:'Écrire pour son retour',adv:`Le bateau navigue avec le client à bord : rien ne presse, envoyez-lui un message pour qu’il passe à son retour au port.`,contacts:[]};
  }
  if(L.k==='parc'||L.k==='stock')return {type:'sendTech',main:kind==='ant'?`Planifier à l’atelier · ${L.site.c}`:`Envoyer un technicien · ${L.site.c}`,adv:`Le bateau est ${L.k==='parc'?'au parc':'en stock'} du site ${kDeS(L.site.c)} : un technicien du site peut ${g}.`,contacts:[]};
  /* À anticiper : rien d'urgent, on prévient le client ou on planifie */
  if(kind==='ant'){
    if(L.client)return {type:'msgClient',main:'Prévenir le client',adv:`Rien d’urgent : prévenez ${L.client} pour ${g}${kFar(L)?', il habite à '+L.dist+' km du bateau':''}.`,contacts:[]};
    return {type:'sendTech',main:`Planifier à l’atelier · ${L.site.c}`,adv:`Rien d’urgent : à planifier avec l’atelier du site ${kDeS(L.site.c)} (client non renseigné).`,contacts:[]};
  }
  if(!kFar(L))return {type:'callClient',main:'Appeler le client',adv:`${L.client} est à ${L.dist} km de son bateau : appelez-le pour qu’il passe ${g==='rebrancher la prise de quai'?'rebrancher la prise de quai':'au bateau'}, ou proposez de vous en charger.`,contacts:cs};
  const pref=pb.safety?['capitainerie','pontonnier','conciergerie','autre']:['pontonnier','conciergerie','capitainerie','autre'];
  const c=[...cs].sort((a,b)=>pref.indexOf(a.t)-pref.indexOf(b.t))[0];
  if(c)return {type:'callSite',main:`Appeler ${c.n}`,contact:c,adv:`${L.client?`${L.client} est ${L.city?`à ${L.dist} km`:'loin'}`:'Le client n’est pas joignable sur place'} : demandez ${c.t==='capitainerie'?'à la capitainerie':c.t==='conciergerie'?'à la conciergerie':'au '+KCTYPES[c.t].toLowerCase()} de ${g}.`,contacts:cs};
  return {type:'sendTech',main:`Envoyer un technicien · ${L.site.c}`,adv:`Le client est loin et aucun contact n’est renseigné pour ${L.port.c} : envoyez quelqu’un du site ${kDeS(L.site.c)}, ou ajoutez un contact sur place.`,contacts:[],noContact:true};
}
/* Les éléments du tableau de bord : un par bateau « maintenant », un par suggestion « à anticiper » */
S.kTake=S.kTake||{};
/* Liste mise en cache : recalculée seulement quand une prise en charge, une suggestion ignorée ou un contact change */
let KIC=null,KICS='';
function kItems(){const sig=JSON.stringify(S.kTake)+'|'+Object.keys(S.aiHide||{}).filter(k=>S.aiHide[k]).join(',')+'|'+JSON.stringify(S.kc)+'|'+JSON.stringify(S.kSnooze||{})+'|'+Math.floor(Date.now()/6e4);if(KIC&&KICS===sig)return KIC;KICS=sig;return KIC=kItemsRaw();}
function kItemsRaw(){
  const items=[],who=()=>PEOPLE[S.user].n;
  withData().forEach(b=>{const L=kLoc(b.id),ds=kNowDevs(b.id);if(!ds.length)return;
    const d=ds[0],dg=kDiag(b.id,d,L),pb={...KPB[d.k]},key='now|'+b.id;
    const others=ds.slice(1).filter(x=>!(d.k==='battS'&&x.k==='quai')).map(x=>KPB[x.k].t.toLowerCase());
    items.push({key,kind:'now',id:b.id,name:b.name,lvl:d.s[0],safety:!!pb.safety,t:dg.t,why:dg.why,others,dot:sDot(d.k,V[b.id],d.s[0],38),cv:sensorTarget(d.k),L,act:kAdvice(b.id,L,pb,'now')});});
  Object.values(REALS).forEach(R=>{const L=kLoc(R.id);
    const fresh=realBad(R.id).filter(r=>!lastSeenTxt(r)&&!aiFor(R.id).some(s=>s.type==='stuck'+r.key));if(!fresh.length)return;const r=fresh[0];
    items.push({key:'now|'+R.id,kind:'now',id:R.id,name:R.name,lvl:r.st,safety:/Bilge|Water sensor|Smoke|Motion/.test(r.raw),t:`${r.n} : ${r.why.toLowerCase()}`,why:`Valeur relevée : ${r.val}.`,others:fresh.slice(1).map(x=>x.n.toLowerCase()),dot:`<svg class="sdot" width="38" height="38" style="width:38px;height:38px" viewBox="-19 -19 38 38" aria-hidden="true">${dotG(rLook(r,rVal(r)),r.st,16.5)}</svg>`,cv:{fam:r.fam,x:r.key},L,act:kAdvice(R.id,L,{g:'aller voir le bateau'},'now')});});
  [...withData().map(b=>b.id),...Object.keys(REALS)].forEach(id=>{const L=kLoc(id),b=boat(id)||REALS[id];
    aiList(id).filter(s=>s.type!=='battdrop'&&s.type!=='net').forEach(s=>{
      const pb={g:s.type==='service'?'prendre rendez-vous pour la révision':s.type==='battworn'?'prévoir le remplacement de la batterie':s.type==='hum'?'aérer la cabine':s.type==='black'?'faire vider la cuve':'aller voir le bateau'};
      items.push({key:'ant|'+id+'|'+s.type,kind:'ant',id,name:b.name,lvl:s.lvl,t:s.t,why:s.d,others:[],dot:`<span class="ki-ai">${ic('sparkle',18)}</span>`,cv:{fam:s.fam,x:s.x},ai:s,L,act:kAdvice(id,L,pb,'ant')});});});
  items.forEach(it=>{it.take=S.kTake[it.key]||null;it.site=it.L.site.id;const z=S.kSnooze&&S.kSnooze[it.key];it.snz=z&&z>Date.now()?z:null;});
  const P={crit:0,warn:1,info:2};
  return items.sort((a,b)=>(a.kind==='now'?0:1)-(b.kind==='now'?0:1)||(b.safety?1:0)-(a.safety?1:0)||P[a.lvl]-P[b.lvl]||a.name.localeCompare(b.name,'fr'));
}

/* ---------- Rendu d'un élément ---------- */
/* « de » ou « d’ » devant un nom de bateau (h muet compris, pas le y de « Yole ») */
const kDeS=c=>/^Les /.test(c)?'des '+c.slice(4):/^Le /.test(c)?'du '+c.slice(3):kDe(c);
const kDe=n=>/^[aeiouéèêëàâäîïôöûüh]/i.test(String(n||''))?'d’'+n:'de '+n;
const kOpen=(id,name)=>`data-capcard="${id}" tabindex="0" role="link" aria-label="Voir les capteurs ${esc(kDe(name))}"`;
const kFiche=(id,name,w,cls='')=>`<button class="sc-boat st-${w} kfiche ${cls}" data-cfiche="${id}" data-tip="Voir la fiche bateau|${esc(name)}" aria-label="Voir la fiche bateau ${esc(kDe(name))}">${ic('boat',cls?16:20)}</button>`;
const kLocIcon=L=>L.k==='mer'?'nav':L.k==='port'?'anchor':'pin';
/* ---------- Rendu d'un élément (v4) : le diagnostic et le conseil se déplient avec « Pourquoi ? » ---------- */
S.kWhy=S.kWhy||{};
const lc1=t=>t?t.charAt(0).toLowerCase()+t.slice(1):t;
function kItemHTML(it,onBoatPage){
  /* v6 : une ligne de liste de travail. À gauche l'état, au centre le problème et le contexte, à droite l'action conseillée.
     Les gestes secondaires (Pourquoi ?, la courbe, ignorer) restent discrets. */
  const a=it.act,tk=it.take,urgent=it.kind==='now'&&(it.lvl==='crit'||it.safety),open=!!S.kWhy[it.key];
  const kid=esc(it.key.replace(/[^a-zA-Z0-9]/g,'-'));
  const ico=a.type==='callSite'||a.type==='callClient'?'phone':a.type==='msgReturn'||a.type==='msgClient'?'send':'wrench';
  const primary=`<button class="btn ${it.kind==='now'?'btn-pri':'btn-out'} btn-sm kv-ip" data-kact="${it.key}">${ic(ico,15)} ${esc(a.main)}<kbd class="kv-k" aria-hidden="true">↵</kbd></button>`;
  const others=(a.contacts||[]).filter(c=>c!==a.contact);
  const why=`<button class="kv-why ${open?'on':''}" data-kwhy="${esc(it.key)}" ${open?'':`data-khov="why|${esc(it.key)}"`} aria-expanded="${open}">${ic('sparkle',14)} ${open?'Masquer':'Pourquoi ?'}</button>`;
  const curve=it.cv&&it.cv.fam?`<button class="kv-ib" data-kcurve="${it.id}|${it.cv.fam}|${esc(it.cv.x)}" aria-label="Voir la courbe" ${kTip('Voir la courbe',it.name)}>${ic('pulse',16)}</button>`:'';
  const hide=it.kind==='ant'?`<button class="kv-ib" data-aihide="${it.id}|${esc(it.ai.type)}" aria-label="Ignorer cette suggestion" ${kTip('Ignorer',it.t)}>${ic('x',16)}</button>`:'';
  const loc=`<span>${ic(kLocIcon(it.L),14)} ${esc(kWhere(it.L))}</span><span>${ic('user',14)} ${esc(kClientTxt(it.L))}</span>`;
  return `<article class="kv-it ${it.kind} s-${it.lvl} ${urgent?'urg':''} ${tk?'taken':''} ${it.snz&&!tk?'snz':''} ${S.kSel.has(it.key)?'sel':''}" id="ki-${kid}" tabindex="-1" data-kkey="${esc(it.key)}" aria-label="${esc(it.t)} · ${esc(it.name)}${urgent?' · urgent':''}${tk?(tk.done?' · fait':' · pris en charge'):''}">
    <div class="kv-iti">${it.dot}${onBoatPage?'':`<label class="kv-sel"><input type="checkbox" data-ksel="${esc(it.key)}" ${S.kSel.has(it.key)?'checked':''} aria-label="Sélectionner : ${esc(it.t)} · ${esc(it.name)}"></label>`}</div>
    <div class="kv-itm">
      <div class="kv-itt"><b>${esc(it.t)}</b>${urgent?`<span class="kv-badge">${ic('alert',13)} Urgent</span>`:''}${onBoatPage?'':`<button class="kv-boat" data-kpeek="${it.id}" aria-keyshortcuts="p" ${kOpen(it.id,it.name)}>${ic('boat',13)} ${esc(it.name)}</button>`}</div>
      ${onBoatPage?'':`<div class="kv-itl">${loc}</div>`}
      ${open?`<div class="kv-diag"><p class="ki-why">${esc(it.why)}${it.others.length?` <span class="muted">Aussi : ${esc(it.others.join(', '))}.</span>`:''}</p><div class="ki-adv">${ic('sparkle',15)}<span>${esc(a.adv)}</span></div>${others.length?`<div class="ki-cts">${others.map(c=>`<button class="kct" data-kcall="${esc(c.n)}|${esc(c.tel)}">${ic('phone',13)} ${esc(kCtLabel(c))}</button>`).join('')}</div>`:''}</div>`:''}
      ${a.noContact&&!tk?`<button class="kv-addc" data-kcadd2="${it.L.port.id}">${ic('phone',13)} Ajouter un contact pour ${esc(it.L.port.c)}</button>`:''}
      ${tk?`<div class="kv-take">${ic('check',15)} <span>${kTakeTxt(tk)}</span>${tk.done?'':`<button class="btn btn-suc btn-xs" data-kdone="${it.key}">Marquer comme fait</button><button class="linkbtn" data-kundo="${it.key}">Annuler</button>`}</div>`:''}
      ${it.snz&&!tk?`<div class="kv-take snz">${ic('clock',15)} <span>Reporté ${kSnzLbl(it.snz)}</span><button class="linkbtn" data-kunsnz="${it.key}">Remettre maintenant</button></div>`:''}
    </div>
    <div class="kv-ita">${tk?'':`${primary}<button class="btn btn-ghost btn-sm" data-ktake="${it.key}">Je m’en occupe<kbd class="kv-k" aria-hidden="true">O</kbd></button>`}<span class="kv-iq">${why}${curve}${hide}${tk&&tk.done?'':`<button class="kv-ib" data-kmenu="${it.key}" aria-haspopup="menu" aria-expanded="false" aria-label="Plus d’actions : plus tard, confier à…" ${kTip('Plus d’actions','Plus tard, confier à un collègue')}>${ic('more',18)}</button>`}</span></div>
  </article>`;
}
/* La phrase de l'assistant sous un bateau du parc, seulement s'il a quelque chose à dire */
function kAiChip(id,small){const s=aiList(id)[0];if(!s)return '';
  return `<span class="kv-chip ${small?'sm':''}" data-tip="${esc(s.d)}|Suggestion de l’assistant">${ic('sparkle',13)}<span>${esc(s.t)}</span></span>`;}

/* ---------- Le parc : carte, cartes ou lignes ---------- */
S.cview=(()=>{try{const v=localStorage.getItem('sp-kix-capview');return v==='lignes'||v==='cartes'?v:'carte'}catch(e){return 'carte'}})();
S.ksite=S.ksite||(()=>{try{const v=localStorage.getItem('sp-kix-site');return v&&(v==='all'||KSITES.some(x=>x.id===v))?v:'all'}catch(e){return 'all'}})();S.kf=S.kf||null;
function fleetRows(cols){
  const sample=withData().map(b=>{const v=V[b.id];
    const ds=cols.filter(c=>v[c]!==undefined).map(c=>{const d=DEV.find(x=>x.k===c);return {c,d,s:d.st(v)}});
    const bad=ds.filter(x=>x.s[0]!=='ok').sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]]);
    return {id:b.id,b,name:b.name,real:false,bad,w:bad.length?bad[0].s[0]:'ok',crit:bad.filter(x=>x.s[0]==='crit').length,warn:bad.filter(x=>x.s[0]==='warn').length};});
  const real=Object.values(REALS).map(R=>{const bad=realBad(R.id);
    return {id:R.id,R,name:R.name,real:true,bad,w:bad.length?bad[0].st:'ok',crit:bad.filter(r=>r.st==='crit').length,warn:bad.filter(r=>r.st==='warn').length};});
  return [...sample,...real].sort((a,c)=>RANK[a.w]-RANK[c.w]||c.crit-a.crit||c.warn-a.warn||a.name.localeCompare(c.name,'fr'));
}
const KALL=DEV.map(d=>d.k);
function kParc(all){
  const cols=COLS.directeur,k=S.dev||null,lines=S.cview==='lignes',map=S.cview==='carte';
  const rows=all.filter(r=>S.cf==='all'||(S.cf==='sea'?kLoc(r.id).k==='mer':r.w===S.cf));
  const tot=rows.length,shown=map?rows:rows.slice(0,S.clim+5);
  const cnt=s=>all.filter(r=>r.w===s).length,sea=all.filter(r=>kLoc(r.id).k==='mer').length;
  const B=withData(),colBad=c=>B.filter(b=>V[b.id][c]!==undefined&&DEV.find(d=>d.k===c).st(V[b.id])[0]!=='ok').length;
  const loc=id=>{const L=kLoc(id);return `${ic(kLocIcon(L),13)} ${esc(kWhere(L,true))}`};
  const card=x=>{let dots='';
    if(x.real)dots=x.bad.map(r=>`<span class="bdot" data-tip="${esc(r.val)} · ${esc(r.why+lastSeenTxt(r))}|${esc(x.name)} · ${esc(r.n)}"><svg class="sdot" width="34" height="34" style="width:34px;height:34px" viewBox="-17 -17 34 34" aria-hidden="true">${dotG((L=>{if(L.mark==null&&L.liq==null&&L.p<10)L.p=100;return L})(rLook(r,rVal(r))),r.st,14.5)}</svg></span>`).join('');
    else{const v=V[x.id];dots=devicesOf(x.id).filter(d=>d.s[0]!=='ok').sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]]).map(d=>`<span class="bdot" data-tip="${esc(d.main(v))} · ${esc(d.s[1])}|${esc(x.name)} · ${esc(d.n)}">${sDot(d.k,v,d.s[0],34)}</span>`).join('');}
    return `<article class="scard st-${x.w} kcard" ${kOpen(x.id,x.name)}>
      <div class="sc-h">${kFiche(x.id,x.name,x.w)}<b data-kpeek="${x.id}">${esc(x.name)}</b></div>
      <div class="kc-loc">${loc(x.id)}</div>${kAiChip(x.id)}
      ${dots?`<div class="bdots">${dots}</div>`:''}
    </article>`};
  const bcCell=x=>`<th class="bc"><span class="kbc">${kFiche(x.id,x.name,x.w,'sm')}<span class="kbn"><b data-kpeek="${x.id}">${esc(x.name)}</b><span>${esc(kWhere(kLoc(x.id),true))}</span>${kAiChip(x.id,true)}</span></span></th>`;
  const lrow=x=>{if(x.real){const top=x.bad[0];return `<tr class="krow" ${kOpen(x.id,x.name)}>${bcCell(x)}<td colspan="${cols.length}" class="kreal"><span class="cell is-${top?top.st:'ok'}">${top?esc(top.n+' : '+top.val):'OK'}</span><span class="muted">${top?esc(top.why+lastSeenTxt(top)):`${x.R.raw.length} capteurs, autre modèle de boîtier`}</span></td></tr>`;}
    const v=V[x.id];return `<tr class="krow" ${kOpen(x.id,x.name)}>${bcCell(x)}${cols.map(c=>{if(v[c]===undefined)return `<td class="${c===k?'sel':''}"><span class="cell is-none" data-tip="Pas de capteur|${esc(x.name)} · ${esc(DEV.find(d=>d.k===c).n)}">—</span></td>`;
      const d=DEV.find(y=>y.k===c),s=d.st(v);return `<td class="${c===k?'sel':''}"><span class="cell is-${s[0]}" data-tip="${esc(d.main(v))} · ${esc(s[1])}|${esc(x.name)} · ${esc(d.n)}">${esc(cellVal(c,v))}</span></td>`}).join('')}</tr>`};
  const more=!map&&tot>shown.length?`<button class="btn btn-ghost more" data-cmore>Afficher 15 bateaux de plus · ${tot-shown.length} restants</button>`:'';
  const body=map?`<div class="kv-mapsplit"><div class="kmapw"><div id="kmap" class="kmap" aria-label="Carte du parc"></div><div class="kmleg"><span><i class="m-crit"></i>Alerte</span><span><i class="m-warn"></i>À surveiller</span><span><i class="m-ok"></i>OK</span><span>${ic('nav',13)} En navigation</span><span>${ic('anchor',13)} Port de la concession</span></div></div>${kMapList(rows)}</div>`
    :lines?`<div class="mxw"><table class="mx kmx"><thead><tr><th class="bc">Bateau</th>${cols.map(c=>{const d=DEV.find(x=>x.k===c),bad=colBad(c);return `<th><button class="mxh ${c===k?'on':''}" data-dev="${c}" aria-pressed="${c===k}" data-tip="${bad} hors seuil|${esc(d.n)} · tapez pour comparer sur tout le parc">${esc(SHORT[c][0])}${SHORT[c][1]?` <span>${SHORT[c][1]}</span>`:''}${bad?`<i class="${B.some(b=>V[b.id][c]!==undefined&&d.st(V[b.id])[0]==='crit')?'is-crit':''}">${bad}</i>`:''}</button></th>`}).join('')}</tr></thead><tbody>${shown.map(lrow).join('')}</tbody></table></div>${more}`
    :`<div class="scgrid bgrid">${shown.map(card).join('')}</div>${more}`;
  const view=`<div class="seg kview" role="group" aria-label="Affichage du parc">${[['carte','map','Carte'],['cartes','grid','Cartes'],['lignes','list','Lignes']].map(([id,i,l])=>`<button data-capview="${id}" aria-pressed="${S.cview===id}">${ic(i,16)} ${l}</button>`).join('')}</div>`;
  return `<section class="card kpark" id="kpark"><div class="card-b" style="display:flex;flex-direction:column;gap:12px">
    <div class="ktools kv-ptools"><div class="fchips">${[['all','Tous',all.length],['crit','Alerte',cnt('crit')],['warn','À surveiller',cnt('warn')],['ok','OK',cnt('ok')],['sea','En navigation',sea]].map(([id,l,n])=>`<button class="fchip" data-cf="${id}" aria-pressed="${S.cf===id}">${l} <span>${n}</span></button>`).join('')}</div>${view}</div>
    ${rows.length||map?body:kParcEmpty()}
  </div></section>`;
}
/* Carte Leaflet (comme le prototype Fleet) : ports de la concession et bateaux, couleur de la pastille = alerte la plus grave */
let KMAP=null;
function kMapInit(){
  const el=document.getElementById('kmap');
  if(KMAP){try{KMAP.remove()}catch(e){}KMAP=null;}
  if(!el)return;
  if(typeof L==='undefined'){el.innerHTML='<div class="kmap-off">Carte indisponible (pas de connexion).</div>';return;}
  const all=fleetRows(KALL).filter(r=>(S.ksite==='all'||kLoc(r.id).site.id===S.ksite)&&(S.cf==='all'||(S.cf==='sea'?kLoc(r.id).k==='mer':r.w===S.cf)));
  const map=KMAP=L.map(el,{zoomControl:true,attributionControl:true,scrollWheelZoom:false});
  const ESRI='https://server.arcgisonline.com/ArcGIS/rest/services/';
  L.tileLayer(ESRI+'Canvas/World_'+(kDarkUI()?'Dark':'Light')+'_Gray_Base/MapServer/tile/{z}/{y}/{x}',{maxNativeZoom:16,maxZoom:19,attribution:'Esri, HERE, Garmin, © OpenStreetMap'}).addTo(map);
  L.tileLayer(ESRI+'Canvas/World_'+(kDarkUI()?'Dark':'Light')+'_Gray_Reference/MapServer/tile/{z}/{y}/{x}',{maxNativeZoom:16,maxZoom:19}).addTo(map);
  KPORTS.filter(p=>S.ksite==='all'||p.site===S.ksite).forEach(p=>{const n=kContacts(p.id).length;
    L.marker([p.lat,p.lon],{icon:L.divIcon({className:'kport',html:`<span>${ic('anchor',12)}</span>`,iconSize:[22,22],iconAnchor:[-7,27]}),keyboard:false,zIndexOffset:500})
      .bindTooltip(`<b>${esc(p.n)}</b><br>${n?n+' contact'+(n>1?'s':'')+' sur place':'aucun contact sur place'}<br>Cliquez pour les contacts`,{direction:'top',offset:[18,-27]}).on('click',()=>{S.kcm=p.id;kRenderCM();}).addTo(map);});
  const color={crit:'#d6283a',warn:'#e9822f',ok:'#22a35d'};
  const group=typeof L.markerClusterGroup==='function'?L.markerClusterGroup({maxClusterRadius:38,showCoverageOnHover:false,iconCreateFunction:c=>{const ms=c.getAllChildMarkers(),w=ms.some(m=>m.options.kw==='crit')?'crit':ms.some(m=>m.options.kw==='warn')?'warn':'ok';return L.divIcon({className:'kclu',html:`<span class="m-${w}">${ms.length}</span>`,iconSize:[36,36]})}}):L.layerGroup();
  const pts=[];KMAPM={};KMAPG=group;
  all.forEach(r=>{const Lc=kLoc(r.id),sea=Lc.k==='mer';pts.push([Lc.lat,Lc.lon]);
    const m=L.marker([Lc.lat,Lc.lon],{kw:r.w,keyboard:false,title:r.name+' · '+kWhere(Lc,true),alt:r.name,icon:L.divIcon({className:'kboat',html:`<span class="m-${r.w} ${sea?'sea':''}" data-kmk="${r.id}" style="${sea?`--hd:${Lc.heading}deg`:''}">${ic(sea?'nav':'boat',sea?13:14)}</span>`,iconSize:[30,30],iconAnchor:[15,15]})});
    m.bindTooltip(`<b>${esc(r.name)}</b><br>${esc(kWhere(Lc,true))}${r.w!=='ok'?`<br><span style="color:${color[r.w]}">${r.w==='crit'?'Alerte':'À surveiller'}</span>`:''}`,{direction:'top',offset:[0,-14]});
    KMAPM[r.id]=m;m.on('click',()=>kMapPeek(r.id));m.on('mouseover',()=>kMapHi(r.id,true,'map'));m.on('mouseout',()=>kMapHi(r.id,false,'map'));
    group.addLayer(m);});
  group.addTo(map);
  if(pts.length)map.fitBounds(pts,{padding:[30,30],maxZoom:12});else map.setView([46.5,-1.7],9);
  setTimeout(()=>{try{map.invalidateSize()}catch(e){}},60);
}

/* ======================= Kix v5 · Vue d'ensemble : des courbes qui répondent aux questions d'une concession =======================
   Chaque graphique est dessiné à la largeur réelle de son cadre (kChart) et redessiné quand elle change :
   les textes restent nets et lisibles du téléphone au grand écran. Couleurs : tokens --kv-* (validés clair et sombre). */
S.ktab=S.ktab||null;S.kth=S.kth||(()=>{try{const v=localStorage.getItem('sp-kix-theme');return ['all','energie','securite','usage','confort','boitiers'].includes(v)?v:'all'}catch(e){return 'all'}})();
const kSiteOk=id=>S.ksite==='all'||kLoc(id).site.id===S.ksite;
const KDAY=86400,kDay=s=>Math.floor(s/KDAY),kDayD=d=>new Date(d*KDAY*1000);
const kDayLbl=d=>{const x=kDayD(d);return `${x.getUTCDate()} ${MO[x.getUTCMonth()]}`};
const kDayWd=d=>`${WD[kDayD(d).getUTCDay()]} ${kDayLbl(d)}`;
const kAiLine=t=>`<div class="kv-ai">${ic('sparkle',15)}<span>${t}</span></div>`;
const kPlur=(n,s,p)=>n+' '+(n>1?(p||s+'s'):s);
const kNames=a=>a.length<=1?a.join(''):a.slice(0,-1).join(', ')+' et '+a[a.length-1];
const kEmpty=t=>`<div class="kempty kv-none">${ic('info',16)} ${t}</div>`;
const kName=id=>(boat(id)||REALS[id]||{}).name||id;
const KTI={sorties:'clock',revisions:'wrench',batteries:'zap',meteo:'waves',humidite:'droplet',sante:'pulse',boitiers:'wifi'},KTMETA={};
function kTile(id,title,q,body,ai,src,cls){const m=KTMETA[id],sp=src?String(src).replace(/<[^>]+>/g,''):'';
  return `<section class="kv-tile ${cls||''}" id="kt-${id}"><div class="kv-th"><span class="kv-thi">${ic(KTI[id]||'grid',17)}</span><div class="kv-tht"><h3>${title}</h3><p class="muted">${q}</p></div>${m||sp?`<span class="kv-thr">${m?`<span class="kv-meta ${m[1]||''}">${m[0]}</span>`:''}${sp?`<button type="button" class="kv-srcb" aria-label="Source et méthode : ${esc(sp)}" data-tip="Source et méthode|${esc(sp)}">${ic('info',16)}</button>`:''}</span>`:''}</div>${body}${ai?kAiLine(ai):''}</section>`;}

/* ---------- Graphiques à la bonne taille ---------- */
const KCH={};let kchN=0,KRO=null;
function kChart(build,cls,label){const id='kch'+(++kchN);KCH[id]=build;return `<div class="kv-ch ${cls||''}" data-kch="${id}" role="group" aria-label="${esc(label||'Graphique')}"></div>`;}
function kDrawOne(el){const b=KCH[el.dataset.kch];if(!b)return;const w=Math.floor(el.clientWidth);if(!w||el._kw===w)return;el._kw=w;el.innerHTML=b(w);if(typeof kTypo==='function')kTypo(el);}
function kDrawCharts(){
  const els=[...document.querySelectorAll('[data-kch]')],live=new Set(els.map(e=>e.dataset.kch));
  Object.keys(KCH).forEach(k=>{if(!live.has(k))delete KCH[k]});
  if(typeof ResizeObserver==='function'){if(KRO)KRO.disconnect();else KRO=new ResizeObserver(es=>es.forEach(e=>kDrawOne(e.target)));els.forEach(e=>KRO.observe(e));}
  els.forEach(kDrawOne);
}
const kTip=(v,l)=>`data-tip="${esc(v)}|${esc(l)}"`;
const kSvg=(w,h,inner)=>`<svg class="kv-svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inner}</svg>`;
const f1=v=>v.toFixed(1);
/* Colonne à bout arrondi (4 px), carrée sur la ligne de base */
function kCol(x,y,w,h,r){r=Math.max(0,Math.min(r==null?4:r,w/2,h));return `M${f1(x)} ${f1(y+h)}V${f1(y+r)}Q${f1(x)} ${f1(y)} ${f1(x+r)} ${f1(y)}H${f1(x+w-r)}Q${f1(x+w)} ${f1(y)} ${f1(x+w)} ${f1(y+r)}V${f1(y+h)}Z`;}
/* Courbe adoucie (quadratiques par les milieux : pas de dépassement) */
function kSmooth(P){if(P.length<3)return P.map((p,i)=>(i?'L':'M')+f1(p[0])+' '+f1(p[1])).join('');let d=`M${f1(P[0][0])} ${f1(P[0][1])}`;
  for(let i=1;i<P.length-1;i++)d+=`Q${f1(P[i][0])} ${f1(P[i][1])} ${f1((P[i][0]+P[i+1][0])/2)} ${f1((P[i][1]+P[i+1][1])/2)}`;const L=P[P.length-1];return d+`L${f1(L[0])} ${f1(L[1])}`;}
/* Colonnes de survol : un trait vertical suit le pointeur, l'infobulle donne la valeur du jour */
function kHover(xs,y0,y1,tips){return xs.map((x,i)=>{const sp=xs.length>1?(i?x-xs[i-1]:xs[1]-x):20,l=i?(xs[i-1]+x)/2:x-sp/2,r=i<xs.length-1?(x+xs[i+1])/2:x+sp/2;
  return `<g class="kv-hx" ${tips[i]}><rect x="${f1(l)}" y="${y0}" width="${f1(Math.max(1,r-l))}" height="${y1-y0}" class="hit"/><line x1="${f1(x)}" x2="${f1(x)}" y1="${y0}" y2="${y1}" class="cx"/></g>`}).join('');}

/* ---------- Données : jours de sortie réels, séries, moyennes par jour ---------- */
const KENG={};
function kRealEng(id){if(KENG[id])return KENG[id];const H=RHIST[id];if(!H)return null;const d=new Set();
  realRows(id).filter(r=>AI_RUN.test(r.raw)).forEach(r=>r.ids.forEach(i=>(H[i]||[]).forEach(p=>d.add(kDay(p[0])))));return KENG[id]=d;}
function kRealRow(id,re,mt){const H=RHIST[id];if(!H)return null;return realRows(id).find(r=>re.test(r.raw)&&(!mt||r.mt===mt)&&(H[r.ids[0]]||[]).length>1)||null;}
const kRealPts=(id,r)=>r&&RHIST[id]?(RHIST[id][r.ids[0]]||[]).map(p=>[p[0],r.cv(p[1])]):[];
function kDaily(P){const m={};P.forEach(([s,v])=>{const d=kDay(s);(m[d]=m[d]||[]).push(v)});return Object.keys(m).map(Number).sort((a,b)=>a-b).map(d=>[d,m[d].reduce((x,y)=>x+y,0)/m[d].length]);}
const KDC={};
function kSampleDaily(id,k,days,endH){const key=id+'|'+k+'|'+days+'|'+endH;if(KDC[key])return KDC[key];const out=[],e=Math.floor(endH/24);
  for(let d=e-days+1;d<=e;d++){let s=0,n=0;for(let h=0;h<24;h+=(d<e-7?2:1)){const t=d*24+h;if(t>endH)break;const x=xval(id,k,t);if(x!=null){s+=x;n++}}if(n)out.push([d,s/n]);}
  return KDC[key]=out;}

/* ---------- Les sorties de la saison : calendrier des jours où les moteurs ont tourné (données réelles) ---------- */
function kTSorties(){
  const T='Les sorties de la saison',Q='Quand vos clients naviguent-ils ? Quand caler l’atelier ?';
  const B=Object.keys(REALS).filter(id=>RHIST[id]&&kSiteOk(id)).map(id=>({id,n:REALS[id].name,d:kRealEng(id)})).filter(x=>x.d&&x.d.size);
  if(!B.length)return kTile('sorties',T,Q,kEmpty('Pas encore de bateau avec un historique de sorties sur ce site.'),'','','wide');
  const from=Math.min(...B.map(x=>kDay(Date.parse(REALS[x.id].period.from+'T00:00:00Z')/1000))),to=Math.max(...B.map(x=>Math.floor(nowOf(x.id)/24)));
  const N=B.length,start=from-((from+3)%7),weeks=Math.ceil((to-start+1)/7);
  const who={};B.forEach(x=>x.d.forEach(d=>{if(d>=from&&d<=to)(who[d]=who[d]||[]).push(x.n)}));
  const step=c=>c?(N===1?3:Math.max(1,Math.min(4,Math.round(c/N*4)))):0;
  /* Les colonnes (semaines) remplissent toute la largeur ; la hauteur des cases reste mesurée */
  const draw=w=>{const lab=32,gap=w<520?2:3,cw=Math.max(6,(w-lab)/weeks-gap),ch=Math.min(16,Math.max(8,cw)),top=20,H=top+7*(ch+gap);let s='',lastX=-99;
    for(let k=0;k<weeks;k++){
      for(let r=0;r<7;r++){const d=start+k*7+r;if(d>to)continue;const c=(who[d]||[]).length,x=lab+k*(cw+gap),y=top+r*(ch+gap),pre=d<from;
        s+=`<rect x="${f1(x)}" y="${y}" width="${f1(cw)}" height="${ch}" rx="${ch>9?3:2}" class="h${pre?'x':step(c)}"${pre?'':' '+kTip(c?kPlur(c,'bateau sorti','bateaux sortis'):'Aucune sortie',kDayWd(d)+(c?' · '+kNames(who[d]):''))}${!pre&&c?` data-klist="day|${d}"`:''}/>`;}
      for(let r=0;r<7;r++){const d=start+k*7+r,dd=kDayD(Math.max(d,from));if((k===0&&r===0)||kDayD(d).getUTCDate()===1){const x=lab+k*(cw+gap);if(x-lastX>=30){s+=`<text x="${f1(x)}" y="12" class="ax">${MO[dd.getUTCMonth()]}</text>`;lastX=x}break;}}
    }
    ['lun.','','mer.','','ven.','','dim.'].forEach((t,r)=>{if(t)s+=`<text x="0" y="${f1(top+r*(ch+gap)+ch/2+4)}" class="ax">${t}</text>`});
    return kSvg(w,H,s);};
  let tot=0,we=0;const byM={};
  Object.entries(who).forEach(([d,a])=>{const D=kDayD(+d),wd=D.getUTCDay(),m=D.getUTCMonth();tot+=a.length;if(wd===0||wd===6)we+=a.length;byM[m]=(byM[m]||0)+a.length;});
  const peak=Object.entries(byM).sort((a,b)=>b[1]-a[1])[0],days=x=>[...x.d].filter(d=>d>=from&&d<=to).length,top=B.slice().sort((a,b)=>days(b)-days(a));
  const last30=Object.entries(who).filter(([d])=>+d>to-30).reduce((a,[,x])=>a+x.length,0);
  let ai=N>1?`${esc(top[0].n)} est sorti ${days(top[0])} jours, ${N>2?`les autres entre ${days(top[N-1])} et ${days(top[1])}`:`${esc(top[1].n)} ${days(top[1])}`}. `:`${esc(top[0].n)} est sorti ${days(top[0])} jours. `;
  ai+=`Mois le plus chargé : ${MOL[+peak[0]]}${tot?`, et ${Math.round(we/tot*100)} % des sorties le week-end`:''}.`;
  if(peak[1]&&last30<peak[1]/2)ai+=` Depuis un mois, les sorties se font rares : c’est le moment de caler les révisions et l’hivernage.`;
  const leg=N===1?`<div class="kv-leg"><span><i class="h0 kv-sw"></i>pas de sortie</span><span><i class="h3 kv-sw"></i>sortie en mer</span></div>`:`<div class="kv-leg kv-seql"><span>Bateaux sortis ce jour-là :</span><span class="kv-ramp"><span>0</span>${[0,1,2,3,4].map(k=>`<i class="h${k}"></i>`).join('')}<span>${N}</span></span></div>`;
  KTMETA.sorties=[`Données réelles · ${kPlur(N,'bateau','bateaux')}`,'real'];
  return kTile('sorties',T,Q,kChart(draw,'kv-heat','Calendrier des jours de sortie')+leg,ai,`Données réelles ${N>1?`des ${N} bateaux DR`:'du bateau DR'}. Un jour de sortie : le moteur a envoyé des valeurs ce jour-là. Survolez un jour pour voir qui est sorti, cliquez pour la liste.`,'wide');
}

/* ---------- Les révisions qui arrivent : jauge jusqu'au palier de révision ---------- */
function kTRevisions(){
  const T='Les révisions qui arrivent',Q='Quels moteurs passer à l’atelier cet hiver ?',rows=[];
  withData().filter(b=>kSiteOk(b.id)).forEach(b=>{const v=V[b.id];if(v.eh==null||v.next==null)return;
    let run=0;for(let t=HNOW-7*24;t<=HNOW;t++)if(outing(b.id,t)===1)run++;
    const left=v.next-v.eh;rows.push({id:b.id,n:b.name,next:v.next,left,when:run?`≈ ${kPlur(Math.max(1,Math.round(left/run)),'semaine')}`:'pas sorti cette semaine'});});
  Object.keys(REALS).filter(id=>RHIST[id]&&kSiteOk(id)).forEach(id=>{const P=kRealPts(id,kRealRow(id,/Engine Hours/,'time_hours'));if(P.length<2)return;
    const h0=P[0][1],h=P[P.length-1][1],next=Math.ceil((h+.01)/100)*100,left=next-h;
    const nd=[...(kRealEng(id)||[])].filter(d=>d>=kDay(P[0][0])&&d<=kDay(P[P.length-1][0])).length,rate=nd?(h-h0)/nd:0,k=rate?Math.max(1,Math.round(left/rate)):0;
    rows.push({id,n:REALS[id].name,next,left,est:true,when:k?`≈ ${kPlur(k,'sortie')}`:''});});
  if(!rows.length)return kTile('revisions',T,Q,kEmpty('Aucun compteur d’heures moteur sur ce site.'));
  rows.sort((a,b)=>a.left-b.left);const soon=rows.filter(r=>r.left<=30);
  const row=r=>{const pct=Math.max(3,Math.min(100,100-r.left)),c=r.left<=10?'s-crit':r.left<=30?'s-warn':'s-calm';
    return `<button class="kv-rev" ${kOpen(r.id,r.n)} ${kTip(nf(r.left)+' h moteur',`${r.n} · avant la révision des ${nf(r.next)} h${r.est?' (palier supposé)':''}`)}><span class="kv-rn"><i class="${c}"></i><b data-kpeek="${r.id}">${esc(r.n)}</b></span><span class="kv-meter ${c}"><i style="width:${pct}%"></i></span><span class="kv-rt"><b>${nf(r.left)} h</b> avant ${nf(r.next)} h${r.est?'*':''}${r.when?`<span class="kv-rw">${r.when}</span>`:''}</span></button>`};
  const f=rows[0];
  const ai=`${esc(f.n)} : plus que ${nf(f.left)} h avant la révision des ${nf(f.next)} h${f.when?` (${f.when} à son rythme)`:''}.${soon.length>1?` ${kPlur(soon.length,'moteur')} à moins de 30 h de leur révision : de quoi remplir l’atelier cet hiver.`:''}`;
  KTMETA.revisions=[kPlur(rows.length,'moteur suivi','moteurs suivis')];
  return kTile('revisions',T,Q,`<div class="kv-revs">${(S.kRevAll?rows:rows.slice(0,5)).map(row).join('')}</div>${rows.length>5?`<button class="kv-more2" data-krevall>${S.kRevAll?'Ne garder que les 5 plus proches':`Voir les ${rows.length-5} autres moteurs`}</button>`:''}`,ai,'Heures moteur relevées par le boîtier. * Bateaux DR : palier de révision supposé tous les 100 h, à remplacer par le carnet du constructeur.');
}

/* ---------- Les batteries du parc : un point par bateau, en essaim sur l'échelle de tension ---------- */
function kTBatteries(){
  const T='Les batteries du parc',Q='Qui risque d’être à plat ?';
  const B=withData().filter(b=>kSiteOk(b.id)&&V[b.id].battS!=null).map(b=>({id:b.id,n:b.name,v:V[b.id].battS,q:V[b.id].quai!==false}));
  if(!B.length)return kTile('batteries',T,Q,kEmpty('Aucune batterie de service suivie sur ce site.'));
  const low=B.filter(b=>b.v<12.2).sort((a,b)=>a.v-b.v);
  const draw=w=>{const Lp=12,Rp=12,lo=11.2,hi=13.6,x=v=>Lp+(Math.max(lo,Math.min(hi,v))-lo)/(hi-lo)*(w-Lp-Rp);
    /* Les étiquettes des zones passent sur deux rangées décalées quand elles se toucheraient (téléphone) */
    const ZL=[[11.2,11.8,'À plat'],[11.8,12.2,'Faible'],[12.2,12.6,'Correcte'],[12.6,13.6,'Chargée']].map(([a,b,l])=>{const n=B.filter(o=>(a<=11.2||o.v>=a)&&(b>=13.6||o.v<b)).length;return {cx:(x(a)+x(b))/2,w:(l.length+3+String(n).length)*6.3}});
    const two=ZL.some((z,i)=>i&&z.cx-z.w/2<ZL[i-1].cx+ZL[i-1].w/2+6),top=two?40:24,H=two?162:146,bot=two?126:110,mid=(top+bot)/2;
    let s='';
    [[11.2,11.8,'z-crit','À plat'],[11.8,12.2,'z-warn','Faible'],[12.2,12.6,'z-mid','Correcte'],[12.6,13.6,'z-ok','Chargée']].forEach(([a,b,c,l],zi)=>{
      const zc=B.filter(o=>(a<=11.2||o.v>=a)&&(b>=13.6||o.v<b)).length;s+=`<g class="kv-zg" data-klist="batt|${c.slice(2)}" tabindex="0" role="button" aria-haspopup="dialog" aria-expanded="false" aria-label="${l} : ${kPlur(zc,'bateau','bateaux')}, voir la liste" ${kTip(kPlur(zc,'bateau','bateaux'),l+' · cliquez pour la liste')}><rect x="${f1(x(a))}" y="${top}" width="${f1(x(b)-x(a))}" height="${bot-top}" class="${c}"/>${x(b)-x(a)>=(two?24:44)?`<text x="${f1((x(a)+x(b))/2)}" y="${two&&zi%2?top-24:top-8}" text-anchor="middle" class="zl">${l}<tspan class="zn"> · ${zc}</tspan></text>`:''}</g>`;});
    s+=`<line x1="${Lp}" x2="${w-Rp}" y1="${bot}" y2="${bot}" class="base"/>`;
    (w<400?[11.6,12.2,12.8,13.4]:[11.4,11.8,12.2,12.6,13,13.4]).forEach(v=>s+=`<line x1="${f1(x(v))}" x2="${f1(x(v))}" y1="${bot}" y2="${bot+4}" class="base"/><text x="${f1(x(v))}" y="${bot+18}" text-anchor="middle" class="ax">${nf(v,1)} V</text>`);
    const r=4.5,dm=2*r+2,P=[];
    B.slice().sort((a,b)=>a.v-b.v).forEach(b=>{const x0=x(b.v);let cx=x0,cy=mid,found=false;
      for(let j=0;j<48&&!found;j++){const xx=x0+(j%2?1:-1)*Math.ceil(j/2)*3;
        for(let k=0;k<80;k++){const y=mid+(k%2?1:-1)*Math.ceil(k/2)*2;if(y<top+r+2||y>bot-r-2)continue;if(!P.some(p=>(p.x-xx)**2+(p.y-y)**2<dm*dm)){cx=xx;cy=y;found=true;break}}}
      P.push({x:cx,y:cy,b});});
    P.forEach(({x:cx,y:cy,b})=>{const c=b.v<11.8?'s-crit':b.v<12.2?'s-warn':b.v>=12.6?'s-ok':'s-mid';
      s+=`<g class="kv-pt" data-kpeekc="${b.id}" aria-hidden="true" ${kTip(nf(b.v,2)+' V',b.n+(b.q?' · prise de quai branchée':' · sans prise de quai'))}><circle cx="${f1(cx)}" cy="${cy}" r="11" class="hit"/><circle cx="${f1(cx)}" cy="${cy}" r="${r}" class="d ${c}${b.q?'':' hollow'}"/></g>`;});
    low.slice(0,3).forEach(b=>{const p=P.find(q=>q.b===b);if(!p)return;const rt=p.x<w/2;s+=`<text x="${f1(p.x+(rt?10:-10))}" y="${p.y+4}" text-anchor="${rt?'start':'end'}" class="lbl">${esc(b.n)}</text>`;});
    return kSvg(w,H,s);};
  const noq=low.filter(b=>!b.q);let ai='';
  if(low.length){const w=low[0];ai=`${kPlur(low.length,'bateau','bateaux')} sous 12,2 V${noq.length?` (${kNames(noq.map(b=>esc(b.n)))} sans prise de quai)`:''}. `;
    if(w.v<11.8)ai+=`${esc(w.n)} est déjà sous 11,8 V : la pompe de cale peut s’arrêter.`;
    else{const sb=serOf(w.id).batt,n=sb.length-1,drop=n>=24?sb[n-24]-sb[n]:0,h=drop>.05?(w.v-11.8)/drop*24:0;
      ai+=h?`Au rythme des dernières 24 h, ${esc(w.n)} passe sous 11,8 V dans ${h<48?Math.max(1,Math.round(h))+' h':Math.round(h/24)+' jours'}.`:`${esc(w.n)} ne baisse plus : à recontrôler demain.`;}}
  else ai='Toutes les batteries de service sont au-dessus de 12,2 V.';
  const leg=`<div class="kv-leg"><span><i class="pt"></i>prise de quai branchée</span><span><i class="pt hollow"></i>sans prise de quai</span></div>`+(low.length?`<div class="kv-acts"><button type="button" class="btn btn-out btn-sm" data-klist="batt|low" aria-haspopup="dialog" aria-expanded="false">${ic('zap',15)} ${low.length>1?`Voir les ${low.length} batteries faibles`:'Voir la batterie faible'}</button></div>`:'');
  KTMETA.batteries=[kPlur(B.length,'bateau','bateaux')];
  return kTile('batteries',T,Q,kChart(draw,'','Tension de la batterie de service de chaque bateau')+leg,ai,'Tension au dernier relevé. Survolez un point pour sa valeur, cliquez dessus pour l’aperçu du bateau, ou sur une zone pour la liste. Les bateaux DR (circuits 24 V) ont leurs seuils sur leur page.');
}

/* ---------- La météo qui arrive : rafales des 5 prochains jours sur le ou les sites affichés, zone de coup de vent ---------- */
const KWD=['mer. 11','jeu. 12','ven. 13','sam. 14','dim. 15'],KWDL=['Mercredi 11','Jeudi 12','Vendredi 13','Samedi 14','Dimanche 15'],KWDV=['mardi','mercredi','jeudi','vendredi','samedi'];
const KWX={sg:[14,21,36,27,12],so:[13,19,31,24,11],lr:[10,14,24,19,9]};
const kA=c=>c.startsWith('Les ')?'aux '+c.slice(4):'à '+c;
function kTMeteo(){
  const T='La météo qui arrive',Q='Quels bateaux sont exposés au prochain coup de vent ?';
  const sites=S.ksite==='all'?KSITES.map(s=>s.id):[S.ksite],F=KWD.map((d,i)=>Math.max(...sites.map(s=>(KWX[s]||KWX.sg)[i])));
  const storm=sites.filter(s=>Math.max(...(KWX[s]||[]))>=30),sname=id=>(KSITES.find(s=>s.id===id)||{}).c||id;
  const ids=[...withData().map(b=>b.id),...Object.keys(REALS)].filter(id=>{const L=kLoc(id);return storm.includes(L.site.id)&&(L.k==='port'||L.k==='mer')});
  const port=ids.filter(id=>kLoc(id).k==='port'),sea=ids.filter(id=>kLoc(id).k==='mer'),exp=port.length+sea.length;
  const risk=port.filter(id=>V[id]&&(V[id].quai===false||V[id].battS<12.2));
  const peak=Math.max(...F),pk=F.indexOf(peak);
  const draw=w=>{const H=178,top=24,bot=132,n=F.length,slot=(w-8)/n,bw=Math.min(24,slot*.45),y=v=>bot-v/40*(bot-top);
    let s=`<rect x="0" y="${top}" width="${w}" height="${f1(y(30)-top)}" class="z-storm"/><line x1="0" x2="${w}" y1="${f1(y(30))}" y2="${f1(y(30))}" class="grid"/><text x="${w-2}" y="${f1(top-8)}" text-anchor="end" class="zl">au-dessus de 30 nd : coup de vent</text><line x1="0" x2="${w}" y1="${bot}" y2="${bot}" class="base"/>`;
    F.forEach((kn,i)=>{const cx=4+slot*i+slot/2,c=kn>=30?'s-crit':kn>=22?'s-warn':'s-calm',yt=y(kn),flag=i===pk&&peak>=30&&exp>0;
      s+=`<g class="kv-wc" ${kn>=30?`data-klist="wx|${i}" tabindex="0" role="button" aria-haspopup="dialog" aria-expanded="false" aria-label="${KWDL[i]} : rafales ${kn} nœuds, voir les bateaux exposés"`:''} ${kTip(kn+' nœuds',`${KWD[i]} · rafales${flag?` · ${exp} bateaux exposés`:''}`)}><rect x="${f1(cx-slot/2)}" y="0" width="${f1(slot)}" height="${H}" class="hit"/><path d="${kCol(cx-bw/2,yt,bw,bot-yt)}" class="${c}"/><text x="${f1(cx)}" y="${f1(yt-7)}" text-anchor="middle" class="val">${kn}</text><text x="${f1(cx)}" y="${bot+18}" text-anchor="middle" class="ax2">${KWD[i]}</text>${flag?`<text x="${f1(cx)}" y="${bot+35}" text-anchor="middle" class="flag">${exp} exposés</text>`:''}</g>`;});
    return kSvg(w,H,s);};
  const where=kNames(storm.map(sname));
  const ai=storm.length?`${KWDL[pk]}, rafales jusqu’à ${peak} nœuds sur ${where} : ${kPlur(port.length,'bateau','bateaux')} au port${risk.length?`, dont ${kNames(risk.map(id=>esc(kName(id))))} sans prise de quai ou avec une batterie faible`:''}${sea.length?`, et ${kNames(sea.map(id=>esc(kName(id))))} en mer, à faire rentrer avant`:''}. Prévenir les capitaineries ${KWDV[pk]} pour faire vérifier les amarres.`
    :`Pas de coup de vent annoncé ${S.ksite==='all'?'sur les sites':kA(sname(S.ksite))} cette semaine : rafales jusqu’à ${peak} nœuds ${KWD[pk]}.`;
  KTMETA.meteo=[S.ksite==='all'?'Exemple · tous les sites':`Exemple · ${sname(S.ksite)}`];
  return kTile('meteo',T,Q,kChart(draw,'','Rafales prévues sur 5 jours, en nœuds')+(storm.length&&exp?`<div class="kv-acts"><button type="button" class="btn btn-out btn-sm" data-klist="wx|${pk}" aria-haspopup="dialog" aria-expanded="false">${ic('phone',15)} Prévenir les capitaineries</button></div>`:''),ai,'Rafales en nœuds, prévisions d’exemple : la plus forte des sites affichés. Dans l’app : la météo de chaque port (comme le prototype Fleet), croisée avec la position et la prise de quai.');
}

/* ---------- L'humidité avant l'hiver : petits multiples des cabines les plus humides ---------- */
function kHumSvg(c,w){const H=64,P=c.P,d0=P[0][0],d1=P[P.length-1][0],x=d=>4+(d-d0)/Math.max(1,d1-d0)*(w-12),lo=40,hi=95,y=v=>6+(1-(Math.max(lo,Math.min(hi,v))-lo)/(hi-lo))*(H-10);
  const pts=P.map(p=>[x(p[0]),y(p[1])]),gid='kvg'+(++kchN),e=pts[pts.length-1],line=kSmooth(pts);
  let s=`<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="g0"/><stop offset="1" class="g1"/></linearGradient></defs>`;
  s+=`<rect x="0" y="0" width="${w}" height="${f1(y(70))}" class="z-risk"/><line x1="0" x2="${w}" y1="${f1(y(70))}" y2="${f1(y(70))}" class="grid"/><text x="4" y="13" class="zl">au-dessus de 70 %</text>`;
  s+=`<path d="${line}L${f1(e[0])} ${H}L${f1(pts[0][0])} ${H}Z" fill="url(#${gid})"/><path d="${line}" class="line"/><circle cx="${f1(e[0])}" cy="${f1(e[1])}" r="4" class="end"/>`;
  s+=kHover(pts.map(p=>p[0]),0,H,P.map(p=>kTip(nf(p[1])+' %',`${c.n} · ${lc1(c.sub)} · ${kDayLbl(p[0])}`)));
  return kSvg(w,H,s);}
function kTHumidite(){
  const T='L’humidité avant l’hiver',Q='Quelles cabines risquent la moisissure ?',C=[];
  withData().filter(b=>kSiteOk(b.id)&&V[b.id].hum!=null).forEach(b=>{const P=kSampleDaily(b.id,'hum',30,HNOW).slice();if(!P.length)return;P[P.length-1]=[P[P.length-1][0],V[b.id].hum];C.push({id:b.id,n:b.name,sub:'Cabine',P});});
  Object.keys(REALS).filter(id=>RHIST[id]&&kSiteOk(id)).forEach(id=>{const end=Math.floor(nowOf(id)/24);
    realRows(id).filter(r=>r.mt==='relative_humidity').forEach(r=>{const P=kDaily(kRealPts(id,r)).filter(p=>p[0]>end-30&&p[1]>5);
      if(P.length>=10){const sub=r.n.replace(/^Humidité\s*/,'').replace(/^(du|de la|de l’|des)\s+/,'');C.push({id,n:REALS[id].name,sub:sub?sub.charAt(0).toUpperCase()+sub.slice(1):'Cabine',P});}});});
  if(!C.length)return kTile('humidite',T,Q,kEmpty('Aucun capteur d’humidité sur ce site.'));
  C.forEach(c=>{c.last=c.P[c.P.length-1][1];c.k=c.P.filter(p=>p[1]>=70).length;});
  const top=C.sort((a,b)=>(b.last>=75)-(a.last>=75)||b.k-a.k||b.last-a.last).slice(0,4);
  const card=c=>{const cl=c.last>=75?'s-crit':c.last>=70?'s-warn':'s-ok';
    return `<div class="kv-hm" ${kOpen(c.id,c.n)}><span class="kv-hmh"><span class="kv-hmn"><i class="${cl}"></i><b data-kpeek="${c.id}">${esc(c.n)}</b><span>${esc(c.sub)}</span></span><b class="kv-hmv">${nf(c.last)} %</b></span><span class="kv-hms2">${c.k?`${kPlur(c.k,'jour')} au-dessus de 70 % sur 30`:'Toujours sous 70 % depuis 30 jours'}</span>${kChart(w=>kHumSvg(c,w),'kv-hmc','Humidité sur 30 jours')}<span class="kv-hmx"><span>il y a 30 j</span><span>aujourd’hui</span></span></div>`};
  const hot=top.filter(c=>c.last>=75),over=top.filter(c=>c.k>=10&&c.last<75),up=c=>c.P.length>7&&c.last-c.P[c.P.length-8][1]>=3;
  const grp=L=>{const by={};L.forEach(c=>(by[c.n]=by[c.n]||[]).push(lc1(c.sub)));return kNames(Object.entries(by).map(([n,subs])=>`${esc(n)} (${esc(kNames(subs))})`))};
  const ai=[hot.length?`${grp(hot)} : déjà au-dessus de 75 %${hot.some(up)?', et ça monte depuis une semaine':''}. À aérer cette semaine.`:'',over.length?`${grp(over)} : au-dessus de 70 % ${over.length>1?'plus d’un jour sur trois':`${over[0].k} jours sur 30`} depuis un mois. Avant l’hiver, prévoir un déshumidificateur ou une aération.`:''].filter(Boolean).join(' ')||'Aucune cabine durablement au-dessus de 70 % ce mois-ci.';
  KTMETA.humidite=[kPlur(C.length,'cabine suivie','cabines suivies')];
  return kTile('humidite',T,Q,`<div class="kv-hms">${top.map(card).join('')}</div>`,ai,'Moyenne par jour sur 30 jours. Zone teintée : au-dessus de 70 %, la moisissure commence ; l’alerte se déclenche à 75 %.','wide');
}

/* ---------- La santé du parc sur 30 jours (historique d'exemple qui finit sur l'état réel du jour) ---------- */
function kTSante(all){
  const T='La santé du parc sur 30 jours',Q='Est-ce que ça s’améliore ?';
  const N=all.length||1,cC=all.filter(r=>r.w==='crit').length,cW=all.filter(r=>r.w==='warn').length,n=30,pk=24,al=[],wa=[],d0=Math.floor(HNOW/24)-(n-1);
  for(let i=0;i<n;i++){const b=i>=pk&&i<pk+3?[3,2,1][i-pk]:0;
    al.push(i===n-1?cC:Math.max(0,Math.round(cC*.6+(hsh(i,11)-.5)*1.6)+b));wa.push(i===n-1?cW:Math.max(0,Math.round(cW*.85+(hsh(i,13)-.5)*2.4)+b));}
  const aw=al.map((v,i)=>v+wa[i]),jump=aw[pk]-aw[pk-1];
  const msg=`${kDayLbl(d0+pk)} : première nuit froide, ${jump} bateaux de plus passent en alerte ou à surveiller (batteries sous 12,2 V). Revenu à la normale en 3 jours.`;
  /* L'échelle suit les bateaux qui demandent de l'attention (le reste du parc va bien, il n'est pas dessiné) */
  const top0=Math.max(...aw),st=top0>30?10:top0>12?5:2,ym=Math.ceil(top0*1.25/st)*st;
  const draw=w=>{const H=170,Lp=28,Rp=10,top=10,bot=134,x=i=>Lp+i/(n-1)*(w-Lp-Rp),y=v=>bot-Math.min(ym,v)/ym*(bot-top);
    const P=a=>a.map((v,i)=>[x(i),y(v)]),band=(lo,hi,c)=>`<path d="${kSmooth(P(hi))}${kSmooth(P(lo).reverse()).replace(/^M/,'L')}Z" class="${c}"/>`;
    let s='';for(let v=0;v<=ym;v+=st)s+=`<line x1="${Lp}" x2="${w-Rp}" y1="${f1(y(v))}" y2="${f1(y(v))}" class="grid"/><text x="${Lp-6}" y="${f1(y(v)+4)}" text-anchor="end" class="ax">${v}</text>`;
    s+=band(al,aw,'a-warn')+band(al.map(()=>0),al,'a-crit');
    s+=`<path d="${kSmooth(P(aw))}" class="edge-warn"/><path d="${kSmooth(P(al))}" class="edge-crit"/>`;
    (w<420?[0,14,29]:[0,7,14,21,29]).forEach(i=>s+=`<text x="${f1(x(i))}" y="${bot+18}" text-anchor="${i===0?'start':i===n-1?'end':'middle'}" class="ax">${kDayLbl(d0+i)}</text>`);
    s+=kHover(al.map((_,i)=>x(i)),top,bot,al.map((v,i)=>kTip(`${v} en alerte · ${wa[i]} à surveiller`,kDayWd(d0+i))));
    s+=`<g class="kv-aipt" ${kTip('Première nuit froide',msg)}><circle cx="${f1(x(pk))}" cy="${f1(y(aw[pk])-10)}" r="10" class="h"/><circle cx="${f1(x(pk))}" cy="${f1(y(aw[pk])-10)}" r="5" class="c"/></g>`;
    return kSvg(w,H,s);};
  const leg=`<div class="kv-leg"><span><i class="s-crit"></i>en alerte</span><span><i class="s-warn"></i>à surveiller</span><span><i class="ai"></i>repéré par l’assistant</span><span class="muted">sur ${kPlur(all.length,'bateau','bateaux')} suivis</span></div>`;
  KTMETA.sante=['Exemple'];
  return kTile('sante',T,'Combien de bateaux demandent de l’attention, jour après jour ?',kChart(draw,'','Bateaux en alerte et à surveiller sur 30 jours')+leg,`${msg} Aujourd’hui : ${cC} en alerte, ${cW} à surveiller sur ${all.length}.`,'Historique d’exemple : l’app ne garde pas encore l’état du parc jour par jour. Le dernier jour est le vrai.');
}

/* ---------- Les boîtiers qui se taisent : barre segmentée ---------- */
function kTBoitiers(){
  const T='Les boîtiers qui se taisent',Q='Panne, ou simplement hiverné ?';
  const S1=withData().filter(b=>kSiteOk(b.id)),late=S1.filter(b=>V[b.id].gsm<=1);
  const reals=Object.keys(REALS).filter(id=>kSiteOk(id)),mute=reals.filter(id=>aiFor(id).some(s=>s.type==='silent'));
  const ok=S1.length-late.length+reals.length-mute.length,nob=S.boats.filter(b=>NOBOX[b.id]&&kSiteOk(b.id));
  const seg=[[ok,'s-ok','à jour'],[late.length,'s-warn','en retard'],[mute.length,'s-crit','avec des capteurs muets'],[nob.length,'s-none','pas de boîtier actif']].filter(x=>x[0]),tot=seg.reduce((a,x)=>a+x[0],0)||1;
  const bar=`<div class="kv-seg" role="group" aria-label="${seg.map(([n,,l])=>n+' '+l).join(', ')}">${seg.map(([n,c,l])=>{const k={'s-warn':'late','s-crit':'mute','s-none':'nob'}[c];return `<span class="${c}" style="flex:${n}" ${k?`data-klist="box|${k}" role="button" tabindex="0" aria-haspopup="dialog" aria-expanded="false" aria-label="${kPlur(n,'bateau','bateaux')} ${l}, voir la liste"`:''} ${kTip(kPlur(n,'bateau','bateaux'),l+(k?' · cliquez pour la liste':''))}>${n/tot>=.08?n:''}</span>`}).join('')}</div>
    <div class="kv-leg">${seg.map(([n,c,l])=>`<span><i class="${c}"></i>${l}${n/tot<.08?` · ${n}`:''}</span>`).join('')}</div>`;
  const parts=[];
  if(late.length)parts.push(`${kNames(late.map(b=>esc(b.name)))} : réseau faible, les valeurs arrivent en retard (antenne ou emplacement du boîtier à vérifier)`);
  if(mute.length)parts.push(`${kNames(mute.map(id=>esc(REALS[id].name)))} : des capteurs ne répondent plus depuis plus de 7 jours`);
  if(nob.length)parts.push(`${kPlur(nob.length,'bateau','bateaux')} sans boîtier actif (stock, mise en service) : rien d’anormal`);
  KTMETA.boitiers=[kPlur(tot,'bateau','bateaux')];
  return kTile('boitiers',T,Q,bar,parts.length?parts.join('. ')+'.':'Tous les boîtiers envoient leurs valeurs à l’heure.','Catégorie système : réseau, dernière remontée, capteurs muets.','wide');
}

/* ---------- Les chiffres du haut, chacun avec sa phrase ---------- */
const kSeaTxt=L=>{const c=L.filter(r=>r.w==='crit'),w=L.filter(r=>r.w!=='crit');return [c.length?`${kNames(c.map(r=>esc(r.name)))} en alerte`:'',w.length?(c.length?`${w.length} à surveiller`:`${kNames(w.map(r=>esc(r.name)))} à surveiller`):''].filter(Boolean).join(', ')};
const KAIG={service:['révision','révisions'],battworn:['batterie usée','batteries usées'],hum:['cabine humide','cabines humides'],silent:['bateau aux capteurs muets','bateaux aux capteurs muets'],winter:['hivernage à prévoir','hivernages à prévoir'],black:['vidange','vidanges'],volt:['batterie qui faiblit','batteries qui faiblissent'],stuck:['fausse alarme','fausses alarmes']};
function kKpis(items,all){
  const now=items.filter(i=>i.kind==='now'),open=now.filter(i=>!i.take),urg=open.filter(i=>i.lvl==='crit'||i.safety),ant=items.filter(i=>i.kind==='ant'),taken=items.filter(i=>i.take);
  const sea=all.filter(r=>kLoc(r.id).k==='mer'),seaBad=sea.filter(r=>r.w!=='ok'),top=urg[0]||open[0];
  const g={};ant.forEach(i=>{const t=(i.ai&&i.ai.type)||'',k=/^volt/.test(t)?'volt':/^stuck/.test(t)?'stuck':t;g[k]=(g[k]||0)+1});
  const gs=Object.entries(g).sort((a,b)=>b[1]-a[1]).slice(0,2).map(([k,n])=>`${n} ${KAIG[k]?KAIG[k][n>1?1:0]:'suggestion'+(n>1?'s':'')}`);
  const who=[...new Set(taken.map(i=>i.take.who.split(' ·')[0]))];
  const kp=(go,ico,n,l,txt,ai,cls)=>`<button class="kkpi kv-kpi ${cls||''}" data-kgoto="${go}" data-khov="${go.split('|')[1]}" aria-keyshortcuts="p" aria-label="${n} ${lc1(l)} : ${txt}"><span class="kk-i">${ic(ico,18)}</span><span class="kk-n">${n}</span><span class="kk-l">${l}</span><span class="kk-s ${ai?'kv-kai':'muted'}">${ai?ic('sparkle',13):''}<span>${txt}</span></span></button>`;
  return `<div class="kkpis">
    ${kp('traiter|now','alert',open.length,'À traiter',top?`${urg.length?'Le plus urgent':'D’abord'} : ${esc(top.name)}, ${esc(lc1(top.t))}`:'Rien à traiter pour l’instant',!!top,urg.length?'is-crit':'')}
    ${kp('traiter|ant','sparkle',ant.length,'À anticiper',gs.length?esc(gs.join(', ')):'Rien à anticiper',!!gs.length,'is-ai')}
    ${kp('traiter|taken','user',taken.length,'Pris en charge',who.length?`Par ${esc(kNames(who))}`:'Personne pour l’instant',false)}
    ${kp('parc|sea','nav',sea.length,'En navigation',seaBad.length?kSeaTxt(seaBad):'Rien à signaler en mer',!!seaBad.length)}
  </div>`;
}

const KTH=[['all','Tout','grid'],['energie','Énergie','zap'],['securite','Sécurité','shield'],['usage','Usage','gauge'],['confort','Confort','droplet'],['boitiers','Boîtiers','wifi']];
function kOverview(all,items){
  /* Ordre de lecture : la saison en grand, puis deux tuiles par rangée de même hauteur, l'humidité et les boîtiers en pleine largeur */
  const L=[['sorties','usage',kTSorties],['revisions','usage',kTRevisions],['batteries','energie',kTBatteries],['meteo','securite',kTMeteo],['sante','securite',kTSante],['humidite','confort',kTHumidite],['boitiers','boitiers',kTBoitiers]];
  const sh=L.filter(t=>S.kth==='all'||t[1]===S.kth);
  return `${kKpis(items,all)}
    <div class="kv-thm" role="group" aria-label="Thème des courbes">${KTH.map(([id,l,i])=>`<button class="fchip" data-kth="${id}" aria-pressed="${S.kth===id}">${ic(i,14)} ${l}</button>`).join('')}</div>
    <div class="kv-tiles ${sh.length===1?'one':''}">${sh.map(t=>t[2](all,items)).join('')}</div>`;
}

/* ---------- La liste à traiter, dans son onglet ---------- */
function kTodo(items){
  const f=S.kf,now=items.filter(i=>i.kind==='now'),ant=items.filter(i=>i.kind==='ant'),urgent=i=>i.lvl==='crit'||i.safety;
  const pick=a=>f==='mine'?a.filter(kMine):f==='urgent'?a.filter(urgent):f==='taken'?a.filter(i=>i.take):f==='sea'?a.filter(i=>i.L.k==='mer'):a;
  const listNow=pick(now),listAnt=pick(ant),showNow=f!=='ant',showAnt=f!=='now'&&f!=='urgent';
  const chips=[[null,'Tout',now.length+ant.length],['now','À faire maintenant',now.length],['urgent','Urgent',now.filter(urgent).length],['ant','À anticiper',ant.length],['taken','Pris en charge',items.filter(i=>i.take).length],['mine','Pour moi',items.filter(kMine).length],['sea','En navigation',items.filter(i=>i.L.k==='mer').length]];
  return `<div class="fchips kv-tf">${chips.filter(([id,,n])=>id!=='mine'||n||f==='mine').map(([id,l,n])=>`<button class="fchip" ${id?`data-kf="${id}"`:'data-kfall'} aria-pressed="${(f||null)===id}">${l} <span>${n}</span></button>`).join('')}<span class="kv-tools"><button type="button" class="kv-tbtn" data-kselmode aria-pressed="${!!(S.kSelMode||S.kSel.size)}">${ic('check',16)} Sélectionner</button><button type="button" class="kv-kbd" data-khelp aria-label="Raccourcis clavier">${ic('keyboard',16)} Raccourcis <kbd>?</kbd></button></span></div>
    ${showNow?`<section class="ksec" id="ksec-now"><h3 class="ksec-t">${ic('alert',20)} À faire maintenant <span class="muted">${listNow.length}</span></h3>
      ${listNow.length?`<div class="kv-list ${kSelCls()}">${listNow.map(i=>kItemHTML(i)).join('')}</div>`:`<div class="kempty">${ic('check',18)} ${kEmptyNow(f)}</div>`}</section>`:''}
    ${showAnt?`<section class="ksec" id="ksec-ant"><h3 class="ksec-t">${ic('sparkle',20)} À anticiper <span class="muted">${listAnt.length}</span></h3>
      <p class="ksec-s muted">Ce que l’assistant voit venir dans les courbes. Chaque suggestion se prend en charge ou s’ignore.</p>
      ${listAnt.length?`<div class="kv-list ${kSelCls()}">${(S.kAntAll||f?listAnt:listAnt.slice(0,6)).map(i=>kItemHTML(i)).join('')}</div>${!S.kAntAll&&!f&&listAnt.length>6?`<button class="kv-more2" data-kantall>Voir les ${listAnt.length-6} autres suggestions</button>`:''}`:`<div class="kempty">${ic('check',18)} ${kEmptyAnt(f)}</div>`}</section>`:''}
    ${kAfterTodo()}${kBulkBar()}`;
}

/* ---------- La page : trois onglets ---------- */
function vCapteursGrid(){
  const all=fleetRows(KALL).filter(r=>kSiteOk(r.id));
  const items=kItems().filter(i=>(S.ksite==='all'||i.site===S.ksite)&&!(i.take&&i.take.done)&&!i.snz);
  const open=items.filter(i=>i.kind==='now'&&!i.take),urg=open.filter(i=>i.lvl==='crit'||i.safety);
  const tab=S.ktab||(urg.length?'traiter':'vue');
  const siteSeg=`<div class="seg ksites" role="group" aria-label="Site">${[['all','Tous les sites'],...KSITES.map(s=>[s.id,s.c])].map(([id,l])=>`<button data-ksite="${id}" aria-pressed="${S.ksite===id}">${id==='all'?ic('map',15):ic('pin',15)} ${id==='all'?'Tous<span class="kst-x"> les sites</span>':esc(l)}</button>`).join('')}</div>`;
  const tabs=[['vue','Vue d’ensemble','grid'],['traiter','À traiter','alert'],['parc','Le parc','boat']];
  return `<div class="top"><div class="h1">Capteurs</div>${infoBtn()}<div class="ktop-r">${siteSeg}<button class="btn btn-out btn-sm" data-kcm="">${ic('phone',15)} Ports et contacts</button></div></div>
  <div class="wrap kdash">
    <div class="kv-tabs" role="tablist" aria-label="Capteurs">${tabs.map(([id,l,i])=>`<button role="tab" class="kv-tab" id="kvt-${id}" data-ktab="${id}" aria-selected="${tab===id}" aria-controls="kvp" tabindex="${tab===id?0:-1}">${ic(i,16)} ${l}${id==='traiter'&&open.length?` <span class="kv-tn ${urg.length?'urg':''}">${open.length}</span>`:''}${id==='parc'?` <span class="kv-tc">${all.length}</span>`:''}</button>`).join('')}</div>
    <div class="kv-panel" role="tabpanel" id="kvp" aria-labelledby="kvt-${tab}">${tab==='vue'?kOverview(all,items):tab==='traiter'?kTodo(items):kParc(all)}</div>
    <div class="proto-note">Prototype · bateaux, ports, positions, clients et contacts d’exemple. Les bateaux « DR » ont des données capteurs réelles (exports Seanapps), leur position est inventée. L’assistant applique des règles simples aux courbes.</div>
  </div>`;
}

/* ---------- En tête de la page d'un bateau : où il est, le client, les contacts, puis ses actions ---------- */
function kBoatHead(id){
  const L=kLoc(id),items=kItems().filter(i=>i.id===id&&!(i.take&&i.take.done)),cs=L.k==='port'?kContacts(L.port.id):[];
  return `<section class="blk kbhead">
    <div class="kbh-g">
      <div><span class="muted">${ic(kLocIcon(L),15)} Où est le bateau</span><b>${esc(kWhere(L))}</b>${L.k==='port'?`<span class="muted">Site ${esc(kDeS(L.site.c))}</span>`:L.k==='mer'?`<span class="muted">Port d’attache : ${esc(L.port.c)}</span>`:''}</div>
      <div><span class="muted">${ic('user',15)} Le client</span><b>${esc(L.client||'Non renseigné')}</b>${L.client?`<span class="muted">${esc(L.city.n)}${L.k==='mer'?' · à bord':` · ${L.dist} km du bateau`}</span><span class="kbh-a"><button class="kct" data-kcall="${esc(L.client)}|${esc(L.tel)}">${ic('phone',13)} ${esc(L.tel)}</button><button class="kct" data-kmsgb="${id}">${ic('msg',13)} Message</button></span>`:''}</div>
      <div><span class="muted">${ic('phone',15)} Contacts sur place</span>${L.k!=='port'?`<span class="muted">${L.k==='mer'?'Le bateau navigue.':'Le bateau est sur un site de la concession.'}</span><span class="kbh-a"><button class="kct" data-kcall="Site ${esc(kDeS(L.site.c))}|${esc(L.site.tel)}">${ic('phone',13)} Site ${esc(kDeS(L.site.c))}</button></span>`:cs.length?`<span class="kbh-a">${cs.map(c=>`<button class="kct" data-kcall="${esc(c.n)}|${esc(c.tel)}">${ic('phone',13)} ${esc(kCtLabel(c))}</button>`).join('')}</span>`:`<span class="muted">Aucun contact pour ${esc(L.port.c)}.</span>`}${L.k==='port'?`<span class="kbh-a"><button class="kct add" ${cs.length?`data-kcm="${L.port.id}"`:`data-kcadd2="${L.port.id}"`}>${cs.length?'Modifier les contacts':'+ Ajouter un contact'}</button></span>`:''}</div>
    </div>
    ${items.length?`<div class="kv-list kbh-l">${items.map(i=>kItemHTML(i,true)).join('')}</div>`:`<div class="kempty">${ic('check',18)} Rien à faire ni à anticiper sur ce bateau.</div>`}
  </section>`;
}

/* ---------- Fenêtre « Ports et contacts » ---------- */
S.kcm=null;
function kRenderCM(){
  let el=document.getElementById('kcmodal');
  if(!el){el=document.createElement('div');el.id='kcmodal';document.body.appendChild(el);}
  if(S.kcm===null){const was=!el.hidden;el.hidden=true;el.innerHTML='';if(was)setTimeout(()=>{const b=document.querySelector('[data-kcm=""]');if(b)b.focus()},0);return;}
  el.hidden=false;
  const row=(pid,c,i)=>`<div class="kcm-r"><select data-kcf="${pid}|${i}|t" aria-label="Type">${Object.entries(KCTYPES).map(([k,l])=>`<option value="${k}" ${c.t===k?'selected':''}>${l}</option>`).join('')}</select><input data-kcf="${pid}|${i}|n" value="${esc(c.n||'')}" placeholder="Nom" aria-label="Nom"><input data-kcf="${pid}|${i}|tel" value="${esc(c.tel||'')}" placeholder="Téléphone" inputmode="tel" aria-label="Téléphone"><button class="btn btn-ghost btn-xs btn-icon" data-kcdel="${pid}|${i}" title="Supprimer ce contact" aria-label="Supprimer ce contact">${ic('x',14)}</button></div>`;
  el.innerHTML=`<div class="pm-scrim" data-kcclose></div>
  <section class="pm kcm" role="dialog" aria-modal="true" aria-labelledby="kcmt">
    <div class="pm-h"><div><h3 id="kcmt">Ports et contacts sur place</h3><div class="muted" style="font-size:13px">Qui appeler quand le client est loin du bateau : capitainerie, pontonnier, conciergerie… Plusieurs contacts par port.</div></div><button class="btn btn-ghost btn-sm btn-icon" data-kcclose aria-label="Fermer" title="Fermer">${ic('x',18)}</button></div>
    <div class="pm-b">${kCmWarn()}${KSITES.map(s=>`<div class="kcm-s"><div class="kcm-st">${ic('pin',15)} Site ${esc(kDeS(s.c))} <span class="muted">${esc(s.tel)}</span></div>
      ${KPORTS.filter(p=>p.site===s.id).map(p=>{const L=S.kc[p.id]||[];return `<div class="kcm-p ${S.kcm===p.id?'on':''}" id="kcm-${p.id}"><div class="kcm-pt">${ic('anchor',15)} <b>${esc(p.n)}</b>${kCmMeta(p.id,L.filter(c=>c.tel||c.n).length)}</div>
        ${L.map((c,i)=>row(p.id,c,i)).join('')}
        <button class="linkbtn" data-kcadd="${p.id}">+ Ajouter un contact</button></div>`}).join('')}</div>`).join('')}</div>
    <div class="pm-foot"><span class="muted" style="margin-right:auto;font-size:12.5px">Enregistré dans ce navigateur (prototype).</span><button class="btn btn-pri" data-kcclose>Terminé</button></div>
  </section>`;
  if(S.kcm){const p=document.getElementById('kcm-'+S.kcm);if(p)p.scrollIntoView({block:'center'});}
  if(!el.contains(document.activeElement)){const f=S.kcm?el.querySelector('#kcm-'+S.kcm+' [data-kcadd]'):el.querySelector('.pm-h [data-kcclose]');if(f)f.focus({preventScroll:!!S.kcm});}
  kTypo(el);
}

/* ---------- Le compteur « À traiter » dans la barre du haut, sur toutes les pages (remplace le bandeau rouge de la v3) ---------- */
/* Les bateaux à traiter maintenant, sur le site choisi : la même liste pour le menu, le compteur du haut et l'onglet */
function kOpenNow(){return kItems().filter(i=>i.kind==='now'&&!i.take&&!i.snz&&(S.ksite==='all'||i.site===S.ksite));}
function kTopTodo(){
  const bar=document.querySelector('.gbar');if(!bar)return;let b=document.getElementById('ktodo');
  const open=kOpenNow(),urg=open.filter(i=>i.lvl==='crit'||i.safety),site=S.ksite==='all'?'':(KSITES.find(x=>x.id===S.ksite)||{}).c||'';
  if(!b){b=document.createElement('button');b.id='ktodo';b.type='button';bar.appendChild(b);}
  b.className='ktodo'+(urg.length?' urg':'');b.dataset.khov='now';b.setAttribute('aria-keyshortcuts','p');b.hidden=!open.length;
  b.innerHTML=`${ic('alert',17)}<span class="kt-l">À traiter${site?`<span class="kt-s"> · ${esc(site)}</span>`:''}</span><span class="kt-n">${open.length}</span>`;
  b.title=urg.length?`${kPlur(urg.length,'urgence')} : ${urg.map(i=>`${i.name}, ${lc1(i.t)}`).join(' ; ')}`:`${open.length} à traiter`;
  b.setAttribute('aria-label',`À traiter${site?' à '+site:''} : ${open.length}${urg.length?`, dont ${kPlur(urg.length,'urgence')}`:''}`);
}

/* ======================= Kix v5 · Page d'un bateau : un seul ensemble au lieu de blocs qui se répètent =======================
   1. Le bateau en un coup d'œil (silhouette + l'essentiel, ancien « En bref ») · 2. Ce qui sort de l'habitude
   3. Journal de bord (événements + compte rendu des sorties) · 4. Bilan de la saison · puis tous les capteurs par famille. */
const KZ={quai:['Prise de quai',30,92],moteur:['Moteur',74,112],batteries:['Batteries',128,112],cale:['Cale',186,126],reservoirs:['Réservoirs',246,114],pont:['Cockpit',70,72],cabine:['Cabine',212,66],boitier:['Boîtier',300,14],instruments:['Instruments',258,40]};
const KZK={cale:'cale',battS:'batteries',battM:'batteries',sol:'batteries',quai:'quai',eh:'moteur',carb:'reservoirs',eau:'reservoirs',noires:'reservoirs',hum:'cabine',fumee:'cabine',porte:'pont',mvt:'pont',gsm:'boitier',pres:'instruments'};
function kZoneReal(r){const x=r.raw;
  if(/Bilge|Water sensor/.test(x))return 'cale';
  if(/Shore/.test(x))return 'quai';
  if(r.fam==='systeme')return 'boitier';
  if(r.mt==='voltage_volts'||r.mt==='current_ampere'||/State Of Charge|State of Charge|Solar/i.test(x))return 'batteries';
  if(/Engine|Oil|Fuel Rate|Genset/.test(x))return 'moteur';
  if(/Fuel Level|Water Level|water level|Black|Grey|Gray|Holding/i.test(x))return 'reservoirs';
  if(/Water Depth|Water Temperature|AWS|AWA|Wind|Air pressure/i.test(x))return 'instruments';
  if(/Humid|Luftfeuchtigkeit|Temperat|Smoke/i.test(x))return 'cabine';
  if(/Status|Door|Motion|Hatch/i.test(x))return 'pont';
  return 'boitier';}
function kZones(id){const Z={},add=(z,o)=>{(Z[z]=Z[z]||[]).push(o)};
  if(V[id]){const v=V[id];devicesOf(id).forEach(d=>{const z=KZK[d.k];if(!z)return;const t=sensorTarget(d.k);add(z,{n:d.n,st:d.s[0],txt:`${d.main(v)} · ${d.s[1]}`,cv:`${id}|${t.fam}|${t.x}`})});}
  else if(REALS[id]){const rows=realRows(id);rows.forEach(r=>rRow(r,false));rows.forEach(r=>add(kZoneReal(r),{n:r.n,st:r.st==='crit'||r.st==='warn'||r.st==='ok'?r.st:'none',txt:r.vals.length?`${r.val} · ${r.why}`:'Pas de valeur',cv:`${id}|${r.fam}|${r.key}`}));}
  return Z;}
/* L'essentiel du bateau (reprend l'ancien bloc « En bref ») */
function kFacts(id){
  if(V[id]){const v=V[id],rows=CFAM.flatMap(f=>famRows(v,f)||[]).filter(Boolean),bad=rows.filter(r=>r.s&&r.s[0]!=='ok'),nx=v.next!=null&&v.eh!=null?v.next-v.eh:null;
    return [['Capteurs',`${rows.length-bad.length} / ${rows.length} normaux`],['Dernier envoi',v.lastSeen],nx!=null?['Avant la révision',`${nf(nx)} h moteur`]:null,v.quai!==undefined?['Prise de quai',v.quai?'Branchée':'Débranchée']:null].filter(Boolean);}
  const R=REALS[id];if(!R)return [];const nb=R.raw.length,nv=R.raw.filter(r=>r[3]!=null).length,bad=realBad(id).length;
  return [['Capteurs',`${nv-bad} / ${nb} normaux`],['Avec une valeur',`${nv} sur ${nb}`],['Dernier relevé',RHIST[id]?lblT(nowOf(id)):'—'],['Boîtier',R.serial||'export Seanapps']];
}
function kSilhouette(id){
  const Z=kZones(id),RK={crit:0,warn:1,ok:2,none:3},STW={crit:'en alerte',warn:'à surveiller',ok:'rien à signaler',none:'pas de valeur'};
  const zs=Object.keys(KZ).filter(z=>Z[z]).map(z=>{const L=Z[z].slice().sort((a,b)=>RK[a.st]-RK[b.st]);return {z,L,w:L[0].st}});
  const g='kvh'+(++kchN);
  let s=`<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="hull0"/><stop offset="1" class="hull1"/></linearGradient></defs>
    <path class="kv-sea" d="M0 128 Q 30 124 60 128 T 120 128 T 180 128 T 240 128 T 300 128 T 360 128 T 420 128 V150 H0Z"/>
    <path class="kv-hull" fill="url(#${g})" d="M14 84 H404 Q 398 108 374 124 Q 360 132 340 132 H52 Q 30 132 22 116 Z"/>
    <path class="kv-deck" d="M14 84 H404"/>
    <path class="kv-cab" d="M118 84 L142 54 Q 146 50 152 50 H326 Q 334 50 340 56 L 372 84 Z"/>
    <path class="kv-cab" d="M196 50 L206 36 Q 208 34 212 34 H298 Q 302 34 304 37 L 312 50 Z"/>
    <path class="kv-win" d="M156 60 H318 Q 322 60 325 63 L 338 76 H 146 Z"/>
    <path class="kv-mast" d="M300 34 V 12 M 290 18 H 310"/><path class="kv-mast" d="M18 84 V 68 H 118"/>`;
  zs.forEach(({z,L,w})=>{const [n,x,y]=KZ[z];s+=`<g class="kv-zd" data-kcurve="${L[0].cv}" tabindex="0" role="button" aria-label="${esc(n)} : ${STW[w]}" ${kTip(n,L.length>1?`${kPlur(L.length,'capteur')} · ${L[0].n} : ${L[0].txt}`:`${L[0].n} : ${L[0].txt}`)}>${w==='crit'||w==='warn'?`<circle cx="${x}" cy="${y}" r="13" class="h s-${w}"/>`:''}<circle cx="${x}" cy="${y}" r="7" class="c s-${w}"/></g>`;});
  const bad=zs.filter(x=>x.w==='crit'||x.w==='warn').sort((a,b)=>RK[a.w]-RK[b.w]);
  const facts=kFacts(id);
  return `<section class="blk kv-sil"><div class="row"><h4>Le bateau en un coup d’œil</h4>${stChip(bad.some(x=>x.w==='crit')?'crit':bad.length?'warn':'ok')}</div>
    <svg viewBox="0 0 420 150" role="img" aria-label="Silhouette du bateau avec l’état de chaque zone">${s}</svg>
    ${facts.length?`<div class="kv-facts">${facts.map(([l,v])=>`<div><span>${l}</span><b>${esc(v)}</b></div>`).join('')}</div>`:''}
    ${bad.length?`<div class="kv-zl"><span class="kv-zlt">À regarder</span>${bad.map(({z,L,w})=>`<button class="kv-zc" data-kcurve="${L[0].cv}"><i class="s-${w}"></i><span><b>${esc(KZ[z][0])}</b><small>${esc(L[0].n)} : ${esc(L[0].txt)}</small></span>${ic('chev',16)}</button>`).join('')}</div>`
      :`<p class="kv-allok">${ic('check',16)} Rien à signaler sur les ${kPlur(zs.length,'zone')} du bateau. Touchez un point pour voir ses courbes.</p>`}
  </section>`;
}
/* Ce qui sort de l'habitude : la plage des 3 semaines d'avant, comparée à la dernière journée */
function kBandSeries(id){const out=[];
  if(V[id]){[['batt','battS','Batterie de service','V',1],['hum','hum','Humidité cabine','%',0]].forEach(([k,dk,n,u,dg])=>{if(V[id][dk]==null)return;const P=kSampleDaily(id,k,28,HNOW),t=sensorTarget(dk);if(P.length>=20)out.push({n,u,dg,P,cv:`${id}|${t.fam}|${t.x}`})});}
  else if(REALS[id]&&RHIST[id]){const end=Math.floor(nowOf(id)/24);realRows(id).filter(r=>/voltage_volts|relative_humidity|temperature_celsius/.test(r.mt)).forEach(r=>{const P=kDaily(kRealPts(id,r)).filter(p=>p[0]>end-28&&p[0]<=end);if(P.length>=20)out.push({n:r.n,u:(r.m&&r.m.u)||'',dg:(r.m&&r.m.d)||0,P,cv:`${id}|${r.fam}|${r.key}`})});}
  return out;}
function kBandOf(sr){const P=sr.P,end=P[P.length-1][0],ref=P.filter(p=>p[0]<=end-7).map(p=>p[1]);if(ref.length<7)return null;
  const so=ref.slice().sort((a,b)=>a-b),q=f=>so[Math.round(f*(so.length-1))],mp={'V':.1,'%':3,'°C':1}[sr.u]||Math.abs(q(.5))*.02;let lo=q(.1),hi=q(.9);const pad=Math.max(mp,(hi-lo)*.15);lo-=pad;hi+=pad;
  const m=P[P.length-1][1],dev=m<lo?m-lo:m>hi?m-hi:0;return {lo,hi,m,dev,score:Math.abs(dev)/Math.max(.01,hi-lo)};}
function kBandSvg(sr,w){const {P,b,u,dg}=sr,H=74,d0=P[0][0],d1=P[P.length-1][0],vs=P.map(p=>p[1]).concat([b.lo,b.hi]),mn=Math.min(...vs),mx=Math.max(...vs),pd=(mx-mn)*.14||1;
  const x=d=>4+(d-d0)/Math.max(1,d1-d0)*(w-12),y=v=>6+(1-(v-mn+pd)/(mx-mn+2*pd))*(H-12),pts=P.map(p=>[x(p[0]),y(p[1])]),e=pts[pts.length-1],out=b.dev!==0;
  let s=`<rect x="0" y="${f1(y(b.hi))}" width="${w}" height="${f1(Math.max(2,y(b.lo)-y(b.hi)))}" rx="3" class="band"/>`;
  if(out)s+=`<rect x="${f1(x(d1-6.5))}" y="0" width="${f1(w-x(d1-6.5))}" height="${H}" class="out"/>`;
  s+=`<path d="${kSmooth(pts)}" class="line"/><circle cx="${f1(e[0])}" cy="${f1(e[1])}" r="4" class="end ${out?'warn':''}"/>`;
  s+=kHover(pts.map(p=>p[0]),0,H,P.map(p=>kTip(`${nf(p[1],dg)} ${u}`,`${sr.n} · ${kDayLbl(p[0])}`)));
  return kSvg(w,H,s);}
function kBands(id){
  const L=kBandSeries(id).map(sr=>({...sr,b:kBandOf(sr)})).filter(x=>x.b).sort((a,b)=>b.b.score-a.b.score).slice(0,3);
  const head=`<div class="row"><h4>Ce qui sort de l’habitude</h4></div><p class="muted kv-bandi">Bande grise : la plage habituelle des 3 semaines d’avant. Zone orange : les derniers jours, quand ils en sortent.</p>`;
  if(!L.length)return `<section class="blk kv-bands">${head}${kEmpty('Pas encore assez d’historique pour comparer.')}</section>`;
  const card=sr=>{const {P,b,u,dg}=sr,out=b.dev!==0;
    const txt=out?`${nf(b.m,dg)} ${u} sur la dernière journée : ${nf(Math.abs(b.dev),dg||1)} ${u} ${b.dev<0?'sous':'au-dessus de'} l’habitude (${nf(b.lo,dg)} à ${nf(b.hi,dg)} ${u}).`:`Dans l’habitude : entre ${nf(b.lo,dg)} et ${nf(b.hi,dg)} ${u} les 3 semaines d’avant.`;
    return `<div class="kv-band ${out?'out':''}" data-kcurve="${sr.cv}" tabindex="0" role="button" aria-label="Voir la courbe : ${esc(sr.n)}"><span class="kv-bh"><b>${esc(sr.n)}</b><span class="kv-bv">${out?`<i class="s-warn"></i>`:''}${nf(P[P.length-1][1],dg)} ${u}</span></span>
      ${kChart(w=>kBandSvg(sr,w),'kv-bandc','Courbe sur 4 semaines avec sa plage habituelle')}
      <span class="kv-bx"><span>il y a 4 semaines</span><span>aujourd’hui</span></span>
      <span class="kv-chip ${out?'':'calm'}">${ic('sparkle',13)}<span>${txt}</span></span></div>`};
  return `<section class="blk kv-bands">${head}${L.map(card).join('')}</section>`;
}
/* Les sorties : un compte rendu automatique de chacune */
function kTrips(id){const out=[];
  if(V[id]){const e=Math.floor(HNOW/24),Lv=levels(id);for(let d=e;d>e-30&&out.length<4;d--){let h=0,s0=null,s1=null;for(let t=d*24;t<d*24+24;t++)if(outing(id,t)===1){h++;if(s0==null)s0=t;s1=t;}
      if(!h)continue;const c0=Lv.c[s0-HSTART],c1=Lv.c[Math.min(Lv.c.length-1,s1+1-HSTART)],bt=xval(id,'batt',s1+2);
      out.push({d,txt:[`${h} h en mer`,c0!=null&&c1!=null&&c0>=c1?`${nf(c0-c1)} % de carburant`:null,bt!=null?`batterie à ${nf(bt,1)} V au retour`:null].filter(Boolean)});}}
  else if(REALS[id]&&RHIST[id]){const days=[...(kRealEng(id)||[])].sort((a,b)=>b-a).slice(0,4),EH=kRealPts(id,kRealRow(id,/Engine Hours/,'time_hours')),FL=kRealPts(id,kRealRow(id,/Fuel Level/));
    const at=(P,d)=>{let v=null;for(const p of P){if(kDay(p[0])<=d)v=p[1];else break}return v};
    days.forEach(d=>{const h1=at(EH,d),h0=at(EH,d-1),f1v=at(FL,d),f0=at(FL,d-1);out.push({d,txt:[h1!=null&&h0!=null&&h1>h0?`+${nf(h1-h0,1)} h moteur`:'moteur en marche',f1v!=null&&f0!=null&&Math.round(f0)!==Math.round(f1v)?(f1v>f0?`plein fait (${nf(f0)} → ${nf(f1v)} %)`:`carburant ${nf(f0)} → ${nf(f1v)} %`):null].filter(Boolean)})});}
  return out;}
/* Journal de bord : les événements (alertes, messages) puis le compte rendu des dernières sorties (reprend l'ancien journal) */
function kJournal(id){
  const ev=[];
  if(V[id]){const b=boat(id);(typeof journal==='function'&&b?journal(b):[]).filter(e=>!/Sortie en mer|Retour au port/.test(e[1])).forEach(e=>ev.push({w:e[0],t:e[1],l:e[2]==='crit'||e[2]==='warn'||e[2]==='ok'?e[2]:'info'}));}
  else if(REALS[id]){realBad(id).slice(0,4).forEach(r=>ev.push({w:lastSeenTxt(r)?lastSeenTxt(r).replace(/^\s*·\s*/,''):'au dernier relevé',t:`${r.n} : ${lc1(r.why)}`,l:r.st}));
    aiFor(id).filter(s=>s.type==='silent').forEach(s=>ev.push({w:'depuis plus de 7 jours',t:s.t,l:'warn'}));}
  const tr=kTrips(id).map(t=>({w:kDayWd(t.d),t:'Sortie en mer',c:t.txt,l:'trip'}));
  const all=[...ev.slice(0,5),...tr];
  return `<section class="blk kv-jrb"><div class="row"><h4>Journal de bord</h4><span class="muted small">Alertes, messages et compte rendu de chaque sortie</span></div>
    ${all.length?`<ol class="kv-jr">${all.map(e=>`<li><i class="s-${e.l}"></i><div><span class="jw">${esc(e.w)}</span><span class="jt">${esc(e.t)}</span>${e.c?`<span class="jc">${e.c.map(x=>`<span>${esc(x)}</span>`).join('')}</span>`:''}</div></li>`).join('')}</ol>`:kEmpty('Pas d’événement ni de sortie ces 30 derniers jours.')}</section>`;
}
/* Le bilan de la saison : ce qu'on peut montrer au client, et lui envoyer */
const KBIL={};
function kBilan(id){
  let from,to,days=[],hours=null,h0=null,h1=null,humMax=null,bilge=0,next=null,left=null;
  if(REALS[id]&&RHIST[id]){const R=REALS[id];from=kDay(Date.parse(R.period.from+'T00:00:00Z')/1000);to=Math.floor(nowOf(id)/24);days=[...(kRealEng(id)||[])].filter(d=>d>=from&&d<=to);
    const EH=kRealPts(id,kRealRow(id,/Engine Hours/,'time_hours'));if(EH.length>1){h0=EH[0][1];h1=EH[EH.length-1][1];hours=h1-h0;next=Math.ceil((h1+.01)/100)*100;left=next-h1;}
    const hums=realRows(id).filter(r=>r.mt==='relative_humidity').flatMap(r=>kDaily(kRealPts(id,r)).map(p=>p[1]).filter(v=>v>5));if(hums.length)humMax=Math.max(...hums);
    bilge=new Set(realRows(id).filter(r=>/Bilge|Water sensor/.test(r.raw)).flatMap(r=>kRealPts(id,r).filter(p=>p[1]>=.5).map(p=>kDay(p[0])))).size;}
  else if(V[id]){const v=V[id];from=Math.ceil(HSTART/24);to=Math.floor(HNOW/24);let hh=0;
    for(let d=from;d<=to;d++){let any=false;for(let t=d*24;t<d*24+24;t++)if(outing(id,t)===1){hh++;any=true}if(any)days.push(d)}
    hours=hh;if(v.eh!=null){h1=v.eh;h0=Math.max(0,v.eh-hh);next=v.next;left=v.next-v.eh;}
    const Hm=kSampleDaily(id,'hum',to-from+1,HNOW);if(Hm.length)humMax=Math.max(...Hm.map(p=>p[1]));bilge=v.cale?1:0;}
  else return '';
  const byM={};days.forEach(d=>{const m=kDayD(d).getUTCMonth();byM[m]=(byM[m]||0)+1});
  const ms=[];for(let m=kDayD(from).getUTCMonth();m<=kDayD(to).getUTCMonth();m++)ms.push(m);
  const mx=Math.max(1,...ms.map(m=>byM[m]||0)),pk=ms.reduce((a,m)=>(byM[m]||0)>(byM[a]||0)?m:a,ms[0]);
  const facts=[[days.length,'jours de sortie'],[hours!=null?`+${nf(hours)} h`:'—',h0!=null?`moteur (${nf(h0)} → ${nf(h1)} h)`:'heures moteur'],[bilge,bilge>1?'jours avec de l’eau en cale':'jour avec de l’eau en cale'],[humMax!=null?nf(humMax)+' %':'—','humidité la plus haute']];
  const L=kLoc(id),first=(L.client||'').split(' ')[0],name=kName(id);
  KBIL[id]=`Bonjour${first?' '+first:''}, voici le bilan de la saison ${kDe(name)} : ${kPlur(days.length,'jour')} de sortie${hours?`, ${nf(hours)} h moteur`:''}${humMax!=null?`, humidité maximale ${nf(humMax)} %`:''}${bilge?'':', aucune eau détectée en cale'}.${left!=null?` La prochaine révision (${nf(next)} h) arrive dans ${nf(left)} h moteur : voulez-vous que nous la prévoyions avec l’hivernage ?`:''} Bonne fin de saison !`;
  const ai=`Saison ${days.length>60?'chargée':days.length>25?'régulière':'calme'} : ${byM[pk]||0} jours de sortie en ${MOL[pk]}.${left!=null?` La révision des ${nf(next)} h arrive dans ${nf(left)} h moteur : la proposer avec l’hivernage.`:''}`;
  return `<section class="blk kv-bil"><div class="row"><h4>Le bilan de la saison</h4><span class="muted small">du ${kDayLbl(from)} au ${kDayLbl(to)}</span></div>
    <div class="kv-rep">${facts.map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join('')}</div>
    <div class="kv-mb" role="img" aria-label="Jours de sortie par mois">${ms.map(m=>`<div ${kTip(kPlur(byM[m]||0,'jour')+' de sortie',MOL[m])}><b>${byM[m]||0}</b><i class="${m===pk?'pk':''}" style="height:${Math.max(3,Math.round((byM[m]||0)/mx*64))}px"></i><span>${MO[m]}</span></div>`).join('')}</div>
    ${kAiLine(ai)}
    <div class="kv-bila"><button class="btn btn-out btn-sm" data-kbilan="${id}">${ic('send',15)} Envoyer le bilan au client</button><span class="muted small">Message prérempli, à relire</span></div></section>`;
}
function kBoatPlus(id){return `<div class="kv-bcols"><div class="kv-bcol">${kSilhouette(id)}${kJournal(id)}</div><div class="kv-bcol">${kBands(id)}${kBilan(id)}</div></div>`;}
/* Titre de la partie détaillée (les familles de capteurs d'avant, inchangées) */
function kFamHead(note){return `<div class="kv-famh"><h3>Tous les capteurs</h3><p class="muted">Rangés par famille. Touchez un capteur pour voir sa courbe, plusieurs pour les croiser.</p>${note||''}</div>`;}
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.kv-band')){e.preventDefault();e.target.click();}});

/* ---------- Événements ---------- */
function kGoFiche(id){S.sel=id;S.listOpen=false;S.btab='info';S.ftab=null;S.fsec={};if(route()==='bateaux')render();else location.hash='#bateaux';}
function kNowTime(){const d=new Date();return d.getHours()+' h '+String(d.getMinutes()).padStart(2,'0')}
function kTake(key,done,who){const t=S.kTake[key]||{who:who||PEOPLE[S.user].n,at:kNowTime()};if(done){t.done=true;t.doneAt=kNowTime();}S.kTake[key]=t;}
function kFind(key){return kItems().find(i=>i.key===key)}
function kAct(it){
  const a=it.act,L=it.L,b=boat(it.id),undo=kSnapTake(it.key);
  if(a.type==='callSite'){kTake(it.key);kCall(a.contact.n,a.contact.tel,undo);}
  else if(a.type==='callClient'){kTake(it.key);kCall(L.client,L.tel,undo);}
  else if(a.type==='sendTech'){kTake(it.key,false,`Technicien · ${L.site.c}`);kToast(`Intervention demandée au site ${kDeS(L.site.c)} · ${it.name}`,undo);}
  else if((a.type==='msgReturn'||a.type==='msgClient')&&b){kTake(it.key);const first=(L.client||'').split(' ')[0];
    const fact=lc1((it.why.split(/(?<=[.!?])\s/)[0]||it.t).replace(/\.$/,''));
    const txt=a.type==='msgReturn'?`Bonjour ${first}, nos capteurs signalent sur ${b.name} : ${fact}. Rien d’urgent : passez nous voir à votre retour au port, nous nous en occupons. Bonne navigation !`
      :`Bonjour ${first}, en suivant les capteurs ${kDe(b.name)}, nous avons vu ceci : ${fact}. Voulez-vous que nous prenions rendez-vous pour nous en occuper ?`;
    goConv(b);setTimeout(()=>{const r=document.getElementById('reply');if(r){r.value=txt;r.focus()}},180);return;}
  render();
}
document.addEventListener('click',e=>{
  const f=e.target.closest('[data-cfiche]');if(f){e.preventDefault();e.stopImmediatePropagation();kGoFiche(f.dataset.cfiche);return;}
  const v=e.target.closest('[data-capview]');if(v){S.cview=v.dataset.capview;try{localStorage.setItem('sp-kix-capview',S.cview)}catch(_){}render();return;}
  const h=e.target.closest('[data-aihide]');if(h){const k=h.dataset.aihide;S.aiHide[k]=true;render();kToast('Suggestion ignorée',()=>{delete S.aiHide[k];render();});return;}
  const ks=e.target.closest('[data-ksite]');if(ks){S.kSel.clear();S.ksite=ks.dataset.ksite;kRemember('sp-kix-site',S.ksite);if(route()!=='capteurs'||S.capBoat){S.capBoat=null;}render();return;}
  const kf=e.target.closest('[data-kf]');if(kf){S.kSel.clear();S.kf=S.kf===kf.dataset.kf?null:kf.dataset.kf;if(S.kf==='sea')S.cf='all';render();const t=document.getElementById(S.kf==='ant'?'ksec-ant':S.kf==='sea'?'kpark':'ksec-now');if(t&&S.kf)t.scrollIntoView({behavior:'smooth',block:'start'});return;}
  if(e.target.closest('[data-kantall]')){S.kAntAll=true;render();return;}
  const kt=e.target.closest('[data-ktake]');if(kt){const k=kt.dataset.ktake,u=kSnapTake(k),it=kFind(k);kTake(k);render();kToast('Vous vous en occupez'+(it?' · '+it.name:''),u);return;}
  const kd=e.target.closest('[data-kdone]');if(kd){const k=kd.dataset.kdone,u=kSnapTake(k),it=kFind(k);kTake(k,true);render();kToast('Marqué comme fait'+(it?' · '+it.name:''),u);return;}
  const ku=e.target.closest('[data-kundo]');if(ku){const k=ku.dataset.kundo,u=kSnapTake(k),was=!!(S.kTake[k]&&S.kTake[k].done);delete S.kTake[k];render();kToast(was?'Action rouverte':'Prise en charge annulée',u);return;}
  const kx=e.target.closest('[data-kact]');if(kx){const it=kFind(kx.dataset.kact);if(it&&/^msg/.test(it.act.type)&&boat(it.id)){kMsgOpen(kx,'it:'+it.key);return;}if(it)kAct(it);return;}
  const kc=e.target.closest('[data-kcall]');if(kc){const [n,t]=kc.dataset.kcall.split('|');kCall(n,t);return;}
  const kv=e.target.closest('[data-kcurve]');if(kv){const [id,fam,x]=kv.dataset.kcurve.split('|');S.capBoat=id;S.dev=null;S.ex.grp=fam;S.ex.show=[x];S.ex.mode='cartes';S.ex.z=null;if(route()!=='capteurs'){location.hash='#capteurs';return;}render();setTimeout(()=>{const ex=document.getElementById('explorer');if(ex)ex.scrollIntoView({behavior:'smooth',block:'center'})},60);return;}
  const cm=e.target.closest('[data-kcm]');if(cm){S.kcm=cm.dataset.kcm;kRenderCM();return;}
  if(e.target.closest('[data-kcclose]')){S.kcm=null;kRenderCM();render();return;}
  const ca=e.target.closest('[data-kcadd]');if(ca){const p=ca.dataset.kcadd;(S.kc[p]=S.kc[p]||[]).push({t:'capitainerie',n:'',tel:''});kSaveContacts();S.kcm=p;kRenderCM();const ins=document.querySelectorAll(`#kcm-${p} input[data-kcf$="|n"]`);if(ins.length)ins[ins.length-1].focus();return;}
  const cd=e.target.closest('[data-kcdel]');if(cd){const [p,i]=cd.dataset.kcdel.split('|');S.kc[p].splice(+i,1);kSaveContacts();kRenderCM();return;}
  const c=e.target.closest('[data-capcard]');if(!c)return;
  const inner=e.target.closest('button,a,input,select');if(inner&&inner!==c&&c.contains(inner))return;
  S.capBoat=c.dataset.capcard;S.dev=null;S.ex.grp=null;S.ex.show=[];S.ex.z=null;if(typeof hideTip==='function')hideTip();
  if(route()!=='capteurs'){location.hash='#capteurs';return;}
  render();document.getElementById('main').scrollTop=0;
});
document.addEventListener('input',e=>{const t=e.target.closest&&e.target.closest('[data-kcf]');if(!t)return;const [p,i,k]=t.dataset.kcf.split('|');if(S.kc[p]&&S.kc[p][+i]){S.kc[p][+i][k]=t.value;kSaveContacts();}});
document.addEventListener('change',e=>{const t=e.target.closest&&e.target.closest('[data-kcf]');if(!t)return;const [p,i,k]=t.dataset.kcf.split('|');if(S.kc[p]&&S.kc[p][+i]){S.kc[p][+i][k]=t.value;kSaveContacts();}});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&S.kcm!==null){S.kcm=null;kRenderCM();render();return;}
  if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('[data-capcard]')&&e.target.tagName!=='BUTTON'){e.preventDefault();e.target.click();}
});

/* ======================= Kix v7 · Le parc en carte : la liste des bateaux à côté, les plus urgents d'abord ======================= */
function kMapList(rows){
  const STL={crit:'Alerte',warn:'À surveiller',ok:'OK'};
  return `<aside class="kv-maplist" aria-label="Bateaux sur la carte"><div class="kv-mlh"><b>${kPlur(rows.length,'bateau','bateaux')}</b><span class="muted">les plus urgents d’abord</span></div>
    <div class="kv-mlb">${rows.length?'':`<p class="kv-mlempty">${kParcEmptyTxt()}</p>`}${rows.map(r=>{const L=kLoc(r.id);return `<button class="kv-mlr" ${kOpen(r.id,r.name)}><i class="s-${r.w}" title="${STL[r.w]||''}"></i><span class="kv-mln"><b data-kpeek="${r.id}">${esc(r.name)}</b><small>${ic(kLocIcon(L),12)} ${esc(kWhere(L,true))}</small>${kAiChip(r.id,true)}</span>${ic('chev',15)}</button>`}).join('')}</div></aside>`;
}

/* ======================= Kix v8 · Ports et contacts : où sont les bateaux, où manque-t-il quelqu'un à appeler ======================= */
const kDarkUI=()=>{const t=document.documentElement.dataset.theme;return t==='dark'||(t!=='light'&&typeof matchMedia==='function'&&matchMedia('(prefers-color-scheme: dark)').matches)};
function kBoatsAt(pid){return [...withData().map(b=>b.id),...Object.keys(REALS)].filter(id=>{const L=kLoc(id);return L.k==='port'&&L.port&&L.port.id===pid}).length;}
function kCmMeta(pid,n){const nb=kBoatsAt(pid);
  return `<span class="kv-cmm">${nb?`<span class="kv-cmb">${ic('boat',13)} ${kPlur(nb,'bateau','bateaux')}</span>`:''}${n?`<span class="kv-cmn">${kPlur(n,'contact')}</span>`:nb?`<span class="kv-cmx">${ic('alert',13)} aucun contact</span>`:'<span class="kv-cmn">aucun contact</span>'}</span>`;}
function kCmWarn(){const miss=KPORTS.filter(p=>kBoatsAt(p.id)&&!kContacts(p.id).length);if(!miss.length)return `<div class="kv-cmok">${ic('check',15)} Chaque port où des bateaux sont amarrés a au moins un contact.</div>`;
  return `<div class="kv-cmwarn">${ic('alert',16)}<span><b>${kPlur(miss.length,'port','ports')} sans contact alors que des bateaux y sont amarrés :</b> ${esc(kNames(miss.map(p=>`${p.c} (${kPlur(kBoatsAt(p.id),'bateau','bateaux')})`)))}. Quand le client est loin, il faudra y envoyer quelqu’un du site.</span></div>`;}

/* ---------- Clavier (v9) : onglets aux flèches, focus piégé dans la fenêtre des contacts ---------- */
document.addEventListener('keydown',e=>{
  const t=e.target.closest&&e.target.closest('.kv-tab[role="tab"]');
  if(t&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
    const tabs=[...document.querySelectorAll('.kv-tab[role="tab"]')],i=tabs.indexOf(t);
    const j=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
    e.preventDefault();S.ktab=tabs[j].dataset.ktab;S.kf=null;render();const n=document.getElementById('kvt-'+S.ktab);if(n)n.focus();return;}
  const m=document.getElementById('kcmodal');
  if(e.key==='Tab'&&m&&!m.hidden){const f=[...m.querySelectorAll('button,input,select,textarea,[tabindex]:not([tabindex="-1"])')].filter(x=>!x.disabled&&x.offsetParent!==null);
    if(!f.length)return;const a=f[0],z=f[f.length-1];
    if(!m.contains(document.activeElement)){e.preventDefault();a.focus();return;}
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}}
});
/* ---------- Typographie (v9) : espace insécable entre un nombre et son unité, espace fine avant : ; ? ! et dans les guillemets ---------- */
function kTypo(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){const t=n.nodeValue;if(!/ |«/.test(t))continue;const p=n.parentNode;if(p&&/^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(p.nodeName))continue;
    const u=t.replace(/(\d) (%|V\b|h\b|nd\b|km\b|°C|Wh\b|W\b|bar\b|tr\/min|nœuds\b|min\b)/g,'$1\u00a0$2').replace(/ ([:;?!»])/g,'\u202f$1').replace(/« /g,'«\u202f');
    if(u!==t)n.nodeValue=u;}}
/* ---------- États vides et retours en arrière (v9) ---------- */
const kSiteSfx=()=>S.ksite==='all'?'':' sur ce site';
function kEmptyNow(f){return f==='mine'?'Rien ne vous est confié pour l’instant.':f==='taken'?'Personne n’a encore pris d’action en charge.':f==='sea'?'Rien à faire pour les bateaux en mer.':f==='urgent'?`Aucune urgence${kSiteSfx()}.`:`Rien à faire maintenant${kSiteSfx()}.`;}
function kEmptyAnt(f){return f==='mine'?'Aucune suggestion pour vous.':f==='taken'?'Aucune suggestion prise en charge.':f==='sea'?'Rien à anticiper pour les bateaux en mer.':`Rien à anticiper${kSiteSfx()}.`;}
function kParcEmptyTxt(){const m={crit:'Aucun bateau en alerte',warn:'Aucun bateau à surveiller',ok:'Aucun bateau sans alerte',sea:'Aucun bateau en navigation'};return `${m[S.cf]||'Aucun bateau'}${kSiteSfx()}.`;}
function kParcEmpty(){return `<div class="kempty kv-none">${ic('info',18)} ${kParcEmptyTxt()} <button class="linkbtn" data-cf="all">Voir tout le parc</button></div>`;}
/* En bas de la liste : ce qui a été fait (on peut le rouvrir) et les suggestions ignorées (on peut les réafficher) */
function kAfterTodo(){
  const done=kItems().filter(i=>i.take&&i.take.done&&(S.ksite==='all'||i.site===S.ksite)),hidden=Object.keys(S.aiHide||{}).filter(k=>S.aiHide[k]).length;let h='';
  const snz=kItems().filter(i=>i.snz&&!i.take&&(S.ksite==='all'||i.site===S.ksite));
  if(snz.length)h+=`<details class="kv-done kv-snz"><summary>${ic('clock',16)} Reportées <span class="muted">${snz.length}</span></summary><div class="kv-donel">${snz.map(i=>`<div class="kv-doner"><span class="kv-dont"><b>${esc(i.t)}</b> · ${esc(i.name)}</span><span class="muted">${kSnzLbl(i.snz)}</span><button class="linkbtn" data-kunsnz="${i.key}">Remettre</button></div>`).join('')}</div></details>`;
  if(done.length)h+=`<details class="kv-done"><summary>${ic('check',16)} Fait aujourd’hui <span class="muted">${done.length}</span></summary><div class="kv-donel">${done.map(i=>`<div class="kv-doner"><span class="kv-dont"><b>${esc(i.t)}</b> · ${esc(i.name)}</span><span class="muted">par ${esc(i.take.who)} à ${esc(i.take.doneAt||i.take.at)}</span><button class="linkbtn" data-kundo="${i.key}">Rouvrir</button></div>`).join('')}</div></details>`;
  if(hidden)h+=`<p class="kv-hidden muted">${kPlur(hidden,'suggestion ignorée','suggestions ignorées')} · <button class="linkbtn" data-kunhide>Les réafficher</button></p>`;
  return h;}
document.addEventListener('click',e=>{if(e.target.closest('[data-kunhide]')){const p={...S.aiHide};S.aiHide={};render();kToast('Suggestions réaffichées',()=>{S.aiHide=p;render();});}});
/* ======================= Kix v10 · Survol et interactions rapides =======================
   Une seule petite fenêtre flottante pour toute l'application :
   · l'aperçu d'un bateau (survol de son nom) : où il est, le client et son numéro, les valeurs clés, ce qu'il y a à faire ;
   · ce qu'il y a derrière un chiffre (survol des chiffres du haut ou du compteur « À traiter ») avec une action par ligne.
   Elle s'ouvre après un court délai, reste ouverte quand la souris y entre, se met à jour quand on agit dedans,
   se ferme avec Échap, un clic ailleurs ou quand on s'en éloigne. Au clavier : touche « p ».
   Sur écran tactile il n'y a pas de survol : toucher un nom ouvre la page du bateau, comme avant. */
const KPOP={el:null,anchor:null,timer:0,closeT:0,sticky:false,key:'',idx:0,live:false,last:0};
const kHoverOK=()=>typeof matchMedia==='function'&&matchMedia('(hover: hover) and (pointer: fine)').matches;
const kTyping=()=>{const a=document.activeElement;return !!a&&(/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)||a.isContentEditable)};
const kPopOn=()=>!!(KPOP.el&&!KPOP.el.hidden);
function kPopEl(){
  if(KPOP.el)return KPOP.el;
  const d=document.createElement('div');d.id='kpop';d.className='kpop';d.hidden=true;d.setAttribute('role','dialog');
  d.addEventListener('pointerenter',()=>clearTimeout(KPOP.closeT));
  d.addEventListener('pointerleave',e=>{if(!KPOP.sticky&&!(KPOP.anchor&&KPOP.anchor.contains(e.relatedTarget)))kPopCloseSoon()});
  document.body.appendChild(d);return KPOP.el=d;}
const kPopSel=key=>key.startsWith('cadd:')?`[data-kcadd2="${key.slice(5)}"]`:key.startsWith('msg:')?kMsgSel(key.slice(4)):key.startsWith('peek:')?`[data-kpeek="${key.slice(5)}"],[data-kpeekc="${key.slice(5)}"],[data-kmk="${key.slice(5)}"]`:key.startsWith('menu:')?`[data-kmenu="${key.slice(5)}"]`:key.startsWith('list:')?`[data-klist="${key.slice(5)}"]`:key.startsWith('trend:')?`[data-ktrend="${key.slice(6)}"]`:`[data-khov="${key.slice(4)}"]`;
const kPopHTML=key=>key.startsWith('cadd:')?kCaddHTML(key.slice(5)):key.startsWith('msg:')?kMsgHTML(key.slice(4)):key.startsWith('peek:')?kPeekHTML(key.slice(5)):key.startsWith('menu:')?kMenuHTML(key.slice(5)):key.startsWith('list:')?kListHTML(...key.slice(5).split('|')):key.startsWith('trend:')?kTrendHTML(...key.slice(6).split('|')):kHovHTML(key.slice(4));
function kPopOpen(anchor,key,o={}){
  const html=kPopHTML(key);if(!html)return;
  const d=kPopEl(),peek=key.startsWith('peek:');clearTimeout(KPOP.closeT);clearTimeout(KPOP.timer);
  if(KPOP.anchor&&KPOP.anchor!==anchor&&KPOP.anchor.matches&&KPOP.anchor.matches('[data-kmenu],[data-klist]'))KPOP.anchor.setAttribute('aria-expanded','false');KPOP.anchor=anchor;KPOP.key=key;KPOP.sticky=!!o.sticky;KPOP.live=false;KPOP.click=!!o.click;if(o.click&&anchor.matches&&anchor.matches('[data-kmenu],[data-klist]'))anchor.setAttribute('aria-expanded','true');
  KPOP.idx=Math.max(0,[...document.querySelectorAll(kPopSel(key))].indexOf(anchor));
  const menu=key.startsWith('menu:'),list=key.startsWith('list:'),trend=key.startsWith('trend:'),why=key.startsWith('hov:why|');d.className='kpop '+(peek?'kpeek':menu?'kmenu':list?'khov klist':trend?'ktrend':why?'khov kwhyp':'khov');d.setAttribute('aria-label',peek?'Aperçu du bateau':menu?'Plus d’actions':list?'Liste des bateaux':trend?'Tendance sur 7 jours':why?'Pourquoi ?':'Détail du chiffre');if(key.startsWith('msg:')){d.className='kpop kmsgp';d.setAttribute('aria-label','Écrire un message');}if(key.startsWith('cadd:')){d.className='kpop kcaddp';d.setAttribute('aria-label','Ajouter un contact sur place');}
  d.innerHTML=kGrab()+html;d.hidden=false;document.body.classList.add('kpop-on');
  if(typeof hideTip==='function')hideTip();kTypo(d);kPopPlace();
  if(o.focus){const f=d.querySelector('button:not([disabled]),a[href]');if(f)f.focus({preventScroll:true});}}
function kPopPlace(){
  const d=KPOP.el,a=KPOP.anchor;if(!d||d.hidden)return;
  if(!a||!a.isConnected){kPopClose();return;}
  if(kSheet()){d.classList.add('sheet');d.style.left='';d.style.top='';kScrim(true);return;}
  d.classList.remove('sheet');kScrim(false);
  const r=a.getBoundingClientRect();if((!r.width&&!r.height)||r.bottom<0||r.top>innerHeight){kPopClose();return;}
  const w=d.offsetWidth,h=d.offsetHeight,m=8;
  let left=Math.min(Math.max(m,r.left),innerWidth-w-m),top=r.bottom+6;
  if(top+h>innerHeight-m)top=r.top-h-6>=m?r.top-h-6:Math.max(m,innerHeight-h-m);
  d.style.left=Math.round(left)+'px';d.style.top=Math.round(top)+'px';}
function kPopClose(){
  clearTimeout(KPOP.timer);clearTimeout(KPOP.closeT);const d=KPOP.el;if(!d||d.hidden)return;
  const back=d.contains(document.activeElement),a=KPOP.anchor;if(a&&a.matches&&a.matches('[data-kmenu],[data-klist]'))a.setAttribute('aria-expanded','false');
  d.hidden=true;d.innerHTML='';document.body.classList.remove('kpop-on');kScrim(false);KPOP.anchor=null;KPOP.sticky=false;KPOP.click=false;KPOP.key='';KPOP.live=false;KPOP.last=Date.now();
  if(back&&a&&a.isConnected)a.focus({preventScroll:true});}
function kPopCloseSoon(){clearTimeout(KPOP.closeT);KPOP.closeT=setTimeout(kPopClose,220);}
/* Après chaque rendu : une action faite dans la fenêtre (prise en charge, appel, fait) la garde ouverte et la met à jour ;
   sinon elle se ferme dès que l'élément d'origine a disparu */
function kPopAfterRender(){
  if(!kPopOn())return;
  if(!KPOP.live){if(!KPOP.anchor||!KPOP.anchor.isConnected)kPopClose();return;}
  KPOP.live=false;let a=KPOP.anchor;
  if(!a||!a.isConnected){const L=document.querySelectorAll(kPopSel(KPOP.key));a=L[Math.min(KPOP.idx,L.length-1)]||null;}
  const html=a&&kPopHTML(KPOP.key);if(!html){kPopClose();return;}
  const d=KPOP.el,fi=[...d.querySelectorAll('button')].indexOf(document.activeElement);
  KPOP.anchor=a;if(KPOP.click&&a.matches&&a.matches('[data-kmenu],[data-klist]'))a.setAttribute('aria-expanded','true');d.innerHTML=kGrab()+html;kTypo(d);kPopPlace();
  if(fi>=0){const nb=d.querySelectorAll('button');const f=nb[Math.min(fi,nb.length-1)];if(f)f.focus({preventScroll:true});}}
/* Pendant qu'une fenêtre est ouverte, les infobulles de la page se taisent (celles de la fenêtre restent) */
if(typeof tip==='function'&&!window._kTipW){const _tip=tip;window._kTipW=1;
  window.tip=function(v,l,x,y){if(kPopOn()){const r=KPOP.el.getBoundingClientRect();if(x<r.left||x>r.right||y<r.top-2||y>r.bottom)return;}return _tip(v,l,x,y)};}

/* ---------- Petits utilitaires ---------- */
const kFirst=t=>String(t||'').split(/(?<=[.!?])\s/)[0];
const kActIcon=a=>a.type==='callSite'||a.type==='callClient'?'phone':a.type==='msgReturn'||a.type==='msgClient'?'send':'wrench';
const kShortAct=a=>a.type==='callSite'||a.type==='callClient'?'Appeler':a.type==='msgReturn'?'Écrire':a.type==='msgClient'?'Prévenir':/atelier/i.test(a.main)?'Planifier':'Envoyer';
const kDotCls=l=>l==='crit'?'s-crit':l==='warn'||l==='off'?'s-warn':l==='ok'?'s-ok':l==='none'?'s-none':'s-ai';
function kTelBtn(name,tel){if(!tel)return '';const how=kHoverOK()?'Copier':'Appeler';
  return `<button type="button" class="kp-tel" data-kcall="${esc(name)}|${esc(tel)}" aria-label="${how} le numéro ${esc(kDe(name))} : ${esc(tel)}" ${kTip(how==='Copier'?'Copier le numéro':'Appeler',name)}>${ic('phone',13)} ${esc(tel)}</button>`;}

/* ---------- Appeler : sur téléphone le numéro est composé, sur ordinateur il est copié (on appelle depuis le poste) ---------- */
function kCopy(text){
  const fb=()=>{const ae=document.activeElement;try{const ta=document.createElement('textarea');ta.value=text;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;left:-999px;top:0;opacity:0';document.body.appendChild(ta);ta.select();const ok=document.execCommand('copy');ta.remove();if(ae&&ae.focus)ae.focus({preventScroll:true});return ok}catch(e){return false}};
  try{if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(text).then(()=>true,()=>fb());}catch(e){}
  return Promise.resolve(fb());}
function kCall(n,t,undo){
  const num=String(t||'').replace(/[^\d+]/g,'');
  if(!kHoverOK()&&num){const a=document.createElement('a');a.href='tel:'+num;a.click();kToast(`Appel : ${n}`,undo);return;}
  kCopy(t).then(ok=>kToast(ok?`Numéro copié : ${t} · ${n}`:`${n} : ${t}`,undo));}

/* ---------- Notification avec « Annuler » : 7 s, mise en pause au survol, aussi Ctrl+Z ---------- */
let KTU=null;
const kMac=()=>/Mac|iPhone|iPad/.test(navigator.platform||'');
function kToast(msg,undo,label,icon){
  let t=document.getElementById('ktoast');
  if(!t){t=document.createElement('div');t.id='ktoast';t.className='ktoast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t);
    t.addEventListener('pointerenter',()=>clearTimeout(kToast._t));t.addEventListener('pointerleave',()=>{clearTimeout(kToast._t);kToast._t=setTimeout(kToastHide,2500)});}
  const o=document.getElementById('toast');if(o)o.classList.remove('show');
  clearTimeout(kToast._t);KTU=undo?{fn:undo,undo:!label}:null;
  t.innerHTML=`<span class="ktoast-i">${ic(icon||'check',16,2.2)}</span><span class="ktoast-m">${esc(msg)}</span>${undo?`<button type="button" class="ktoast-u" data-kundoact>${label?esc(label):`Annuler<kbd>${kMac()?'⌘':'Ctrl'} Z</kbd>`}</button>`:''}`;
  kTypo(t);t.classList.add('show');kToast._t=setTimeout(kToastHide,undo?7000:3200);}
function kToastHide(){const t=document.getElementById('ktoast');if(t)t.classList.remove('show');KTU=null;}
function kUndo(viaKey){if(!KTU||(viaKey&&!KTU.undo))return false;const a=KTU;KTU=null;a.fn();if(a.undo)kToast('Annulé');else kToastHide();return true;}
/* La prise en charge d'une action telle qu'elle était, pour pouvoir y revenir */
function kSnapTake(key){const p=S.kTake[key]?{...S.kTake[key]}:null;return ()=>{if(p)S.kTake[key]=p;else delete S.kTake[key];render();};}

/* ---------- L'aperçu d'un bateau ---------- */
const KSTW={crit:'En alerte',warn:'À surveiller',off:'À surveiller',ok:'Rien à signaler'};
function kPeekFacts(id){
  const v=V[id];
  if(v){const o=['battS','quai','cale','hum'].filter(k=>v[k]!==undefined).slice(0,3).map(k=>{const d=DEV.find(x=>x.k===k);return [k==='battS'?'Batterie':k==='cale'?'Cale':d.n,d.main(v),d.st(v)[0]];});
    o.push(['Dernier envoi',v.lastSeen,v.gsm!=null&&v.gsm<=1?'warn':'ok']);return o;}
  if(!REALS[id])return [];
  /* Boîtiers réels : une valeur qui n'est plus relevée est grisée, avec sa date */
  const bad=realBad(id).slice(0,3).map(r=>{const old=lastSeenTxt(r).replace(' · relevé le ','');return [old?`${r.n} (${old})`:r.n,r.val,old?'old':r.st];});
  return [...bad,['Dernier relevé',RHIST[id]?lblT(nowOf(id)):'—','ok']].slice(0,4);}
function kPeekHTML(id){
  const b=boat(id)||REALS[id];if(!b)return '';
  const L=kLoc(id),row=fleetRows(KALL).find(r=>r.id===id)||{w:'ok'},w=row.w;
  const its=kItems().filter(i=>i.id===id&&!(i.take&&i.take.done)&&!i.snz),it=its.find(i=>i.kind==='now')||its[0],more=its.length-(it?1:0);
  const fx=kPeekFacts(id);
  const act=it?(it.take?`<div class="kp-tk">${ic('check',14)}<span>${kTakeTxt(it.take)}</span>${it.take.done?'':`<button type="button" class="btn btn-suc btn-xs" data-kdone="${it.key}">Fait</button><button type="button" class="kv-ib kp-mo" data-kmenu="${it.key}" data-knoclose aria-haspopup="menu" aria-expanded="false" aria-label="Plus d’actions : plus tard, confier à, copier le résumé" ${kTip('Plus d’actions','Plus tard, confier à, copier le résumé')}>${ic('more',18)}</button>`}</div>`
      :`<div class="kp-a"><button type="button" class="btn ${it.kind==='now'?'btn-pri':'btn-out'} btn-sm" data-kact="${it.key}">${ic(kActIcon(it.act),15)} ${esc(it.act.main)}</button><button type="button" class="btn btn-ghost btn-sm" data-ktake="${it.key}">Je m’en occupe</button><button type="button" class="kv-ib kp-mo" data-kmenu="${it.key}" data-knoclose aria-haspopup="menu" aria-expanded="false" aria-label="Plus d’actions : plus tard, confier à, copier le résumé" ${kTip('Plus d’actions','Plus tard, confier à, copier le résumé')}>${ic('more',18)}</button></div>`):'';
  return `<div class="kp-h"><i class="kp-dot ${kDotCls(w)}"></i><b class="kp-n">${esc(b.name)}</b><span class="kp-st st-${w}">${KSTW[w]||''}</span></div>
    <div class="kp-l">${ic(kLocIcon(L),14)}<span>${esc(kWhere(L))}</span></div>
    <div class="kp-l">${ic('user',14)}<span>${esc(kClientTxt(L))}</span></div>
    ${L.client&&L.tel?`<div class="kp-ca">${kTelBtn(L.client,L.tel)}${boat(id)?`<button type="button" class="kp-tel kp-msg" data-kmsgb="${id}" aria-label="Écrire à ${esc(L.client)}">${ic('msg',13)} Message</button>`:''}</div>`:''}
    ${fx.length?`<div class="kp-f">${fx.map(([l,v,s])=>`<div><span>${esc(l)}</span><b class="${s==='crit'||s==='warn'||s==='old'?'v-'+s:''}">${esc(v)}</b></div>`).join('')}</div>`:''}
    ${it?`<div class="kp-i ${it.kind} ${it.kind==='now'?kDotCls(it.lvl):''}"><div class="kp-it">${it.kind==='now'?ic('alert',15):ic('sparkle',15)}<b>${esc(it.t)}</b></div><p>${esc(kFirst(it.why))}</p>${act}${more>0?`<button type="button" class="kp-also" data-capcard="${id}">Et ${kPlur(more,'autre action','autres actions')} sur ce bateau ${ic('chev',13)}</button>`:''}</div>`
      :`<div class="kp-ok">${ic('check',15)} Rien à faire sur ce bateau.</div>`}
    <div class="kp-f2"><button type="button" class="kp-lk" data-capcard="${id}">${ic('pulse',15)} Voir les capteurs</button><button type="button" class="kp-lk" data-cfiche="${id}">${ic('boat',15)} Fiche bateau</button></div>`;}

/* ---------- Ce qu'il y a derrière un chiffre, avec une action par ligne ---------- */
function kHovRow(i,btn){return `<div class="kp-row"><i class="kp-dot ${kDotCls(i.kind==='ant'?'ai':i.lvl)}"></i><button type="button" class="kp-rt" data-capcard="${i.id}"><b>${esc(i.t)}</b><span>${esc(i.name)} · ${esc(kWhere(i.L,true))}</span></button>${btn}</div>`;}
const kActBtn=i=>`<button type="button" class="btn btn-out btn-xs" data-kact="${i.key}" aria-label="${esc(i.act.main)} (${esc(i.name)})" ${kTip(i.act.main,i.name)}>${ic(kActIcon(i.act),14)} ${kShortAct(i.act)}</button>`;
function kHovBox(title,n,rows,empty,go,goL){
  return `<div class="kp-hh"><b>${title}</b><span class="kp-hn">${n}</span></div>${rows?`<div class="kp-list">${rows}</div>`:`<p class="kp-empty">${empty}</p>`}<button type="button" class="kp-more" data-kgoto="${go}">${goL||'Tout voir'} ${ic('chev',14)}</button>`;}
function kHovHTML(k){
  if(k.startsWith('why|'))return kWhyHTML(k.slice(4));
  const items=kItems().filter(i=>(S.ksite==='all'||i.site===S.ksite)&&!(i.take&&i.take.done)&&!i.snz);
  if(k==='now'){const L=items.filter(i=>i.kind==='now'&&!i.take);return kHovBox('À traiter maintenant',L.length,L.map(i=>kHovRow(i,kActBtn(i))).join(''),'Rien à traiter pour l’instant.','traiter|now');}
  if(k==='ant'){const L=items.filter(i=>i.kind==='ant'&&!i.take);return kHovBox('À anticiper',L.length,L.slice(0,6).map(i=>kHovRow(i,kActBtn(i))).join(''),'Rien à anticiper.','traiter|ant',L.length>6?`Voir les ${L.length} suggestions`:'');}
  if(k==='taken'){const L=items.filter(i=>i.take);
    return kHovBox('Pris en charge',L.length,L.map(i=>`<div class="kp-row"><i class="kp-dot ${kDotCls(i.kind==='ant'?'ai':i.lvl)}"></i><button type="button" class="kp-rt" data-capcard="${i.id}"><b>${esc(i.t)}</b><span>${esc(i.name)} · ${esc(i.take.who)} à ${esc(i.take.at)}</span></button><button type="button" class="btn btn-suc btn-xs" data-kdone="${i.key}" aria-label="Marquer comme fait (${esc(i.name)})">Fait</button></div>`).join(''),'Personne n’a encore pris d’action en charge.','traiter|taken');}
  if(k==='sea'){const R=fleetRows(KALL).filter(r=>kSiteOk(r.id)&&kLoc(r.id).k==='mer');
    return kHovBox('En navigation',R.length,R.map(r=>{const L=kLoc(r.id);return `<div class="kp-row"><i class="kp-dot ${kDotCls(r.w)}"></i><button type="button" class="kp-rt" data-capcard="${r.id}"><b>${esc(r.name)}</b><span>${esc(lc1(L.zone||''))}${L.client?' · '+esc(L.client)+' à bord':''}</span></button>${L.client?kTelBtn(L.client,L.tel):''}</div>`}).join(''),'Aucun bateau en mer.','parc|sea','Voir sur la carte');}
  return '';}

/* ---------- Ouverture au survol (après un délai), au clavier (« p »), fermeture ---------- */
function kOpenFor(a,focus){kPopOpen(a,a.dataset.kpeek?'peek:'+a.dataset.kpeek:a.dataset.ktrend?'trend:'+a.dataset.ktrend:'hov:'+a.dataset.khov,{focus,sticky:!!focus});}
function kPeekTarget(ae){if(!ae||ae===document.body||!ae.closest)return null;
  const own=ae.closest('[data-kpeek],[data-khov],[data-ktrend]');if(own)return own;
  const inner=ae.querySelector('[data-kpeek]');if(inner)return inner;
  const row=ae.closest('.kv-it,.kv-mlr,.kcard,.krow,.kv-rev,.kv-hm');return row?row.querySelector('[data-kpeek]'):null;}
const kLiveClick=t=>{const b=t.closest('[data-kact]');if(b){const it=kFind(b.dataset.kact);return !!it&&!/^msg/.test(it.act.type);}return !!t.closest('[data-ktake],[data-kdone],[data-kcall]');};
document.addEventListener('pointerover',e=>{
  if(e.pointerType==='touch'||!kHoverOK())return;
  const a=e.target.closest&&e.target.closest('[data-kpeek],[data-khov],[data-ktrend]');if(!a||(KPOP.el&&KPOP.el.contains(a)))return;
  if(KPOP.anchor===a){clearTimeout(KPOP.closeT);return;}
  if(KPOP.sticky)return;
  const warm=kPopOn()||Date.now()-KPOP.last<500;clearTimeout(KPOP.timer);
  KPOP.timer=setTimeout(()=>{if(a.isConnected&&a.matches(':hover'))kOpenFor(a)},warm?90:a.dataset.khov?300:450);});
document.addEventListener('pointerout',e=>{
  const a=e.target.closest&&e.target.closest('[data-kpeek],[data-khov],[data-ktrend]');if(!a)return;const to=e.relatedTarget;
  if(to&&(a.contains(to)||(KPOP.el&&KPOP.el.contains(to))))return;
  clearTimeout(KPOP.timer);if(KPOP.anchor===a&&!KPOP.sticky)kPopCloseSoon();});
document.addEventListener('click',e=>{
  if(e.target.closest('[data-kundoact]')){kUndo();return;}
  if(!kPopOn())return;
  if(KPOP.el.contains(e.target)){if(e.target.closest('button,a')&&!e.target.closest('[data-knoclose],button[type="submit"]')){if(!KPOP.key.startsWith('menu:')&&kLiveClick(e.target))KPOP.live=true;else setTimeout(kPopClose,0);}return;}
  if(KPOP.click&&KPOP.anchor&&KPOP.anchor.contains(e.target))return;
  kPopClose();},true);
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&kPopOn()){e.preventDefault();e.stopImmediatePropagation();kPopClose();return;}
  if(e.key==='Tab'&&kPopOn()&&KPOP.el.contains(document.activeElement)){
    const f=[...KPOP.el.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea')].filter(x=>x.offsetParent!==null);if(!f.length)return;
    const i=f.indexOf(document.activeElement),j=e.shiftKey?(i<=0?f.length-1:i-1):(i>=f.length-1?0:i+1);e.preventDefault();f[j].focus();return;}
  if(kTyping()||e.altKey)return;
  if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&e.key.toLowerCase()==='z'){if(kUndo(true))e.preventDefault();return;}
  if(e.ctrlKey||e.metaKey)return;
  if(e.key==='p'||e.key==='P'){const a=kPeekTarget(document.activeElement);
    if(a){e.preventDefault();if(KPOP.anchor===a&&kPopOn())kPopClose();else kOpenFor(a,true);}}},true);
window.addEventListener('scroll',()=>{if(kPopOn())kPopPlace();},true);
window.addEventListener('resize',()=>{if(kPopOn())kPopPlace();});
/* ======================= Kix v10 · tour 2 : la liste de travail rapide =======================
   · « ⋯ » sur chaque ligne : Plus tard (1 h, ce soir, demain, lundi), Confier à un collègue, copier le numéro du client.
     Une urgence (eau en cale, fumée…) ne se reporte pas.
   · Au clavier : J/K ou flèches pour passer d'une ligne à l'autre, Entrée = action conseillée, O = je m'en occupe,
     F = fait, R = plus tard, C = confier, I = pourquoi, X = ignorer, P = aperçu, Ctrl+Z = annuler, ? = l'aide.
   · Les actions reportées ont leur section en bas de la liste et reviennent seules à l'heure dite. */
I.more='<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>';
I.keyboard='<path d="M10 8h.01M12 12h.01M14 8h.01M16 12h.01M18 8h.01M6 8h.01M7 16h10M8 12h.01"/><rect width="20" height="16" x="2" y="4" rx="2"/>';
I.copy='<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>';
S.kSnooze=S.kSnooze||{};
const kUrgent=i=>i.kind==='now'&&(i.lvl==='crit'||i.safety);
/* Les clés d'action contiennent déjà des « | » (« now|b2 ») : on coupe au dernier */
const kLast=s=>{const i=String(s).lastIndexOf('|');return [s.slice(0,i),s.slice(i+1)]};
const KWDAY=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
const kHM=d=>d.getHours()+' h'+(d.getMinutes()?' '+String(d.getMinutes()).padStart(2,'0'):'');
/* Les choix de « Plus tard », selon l'heure qu'il est */
function kSnzOpts(){
  const n=new Date(),h=n.getHours(),at=(d,hh)=>{const x=new Date(n);x.setDate(x.getDate()+d);x.setHours(hh,0,0,0);return x};
  const o=[['Dans 1 heure',new Date(Date.now()+3600e3)]];
  if(h<16)o.push(['Ce soir',at(0,18)]);
  o.push(['Demain matin',at(1,9)]);
  const toMon=(8-n.getDay())%7||7;if(toMon>1)o.push(['Lundi matin',at(toMon,9)]);
  return o.map(([l,d])=>[l,d.getTime(),kHM(d)+(d.toDateString()===n.toDateString()?'':` · ${KWDAY[d.getDay()].slice(0,3)}. ${d.getDate()}`)]);}
function kSnzLbl(t){const d=new Date(t),n=new Date(),z=x=>new Date(x).setHours(0,0,0,0),days=Math.round((z(d)-z(n))/864e5);
  return days<=0?`jusqu’à ${kHM(d)}`:days===1?`jusqu’à demain ${kHM(d)}`:`jusqu’à ${KWDAY[d.getDay()]} ${kHM(d)}`;}
/* Qui s'en occupe : pris en charge, confié, ou fait */
function kTakeTxt(tk){return tk.done?`Fait par <b>${esc(tk.who)}</b> à ${esc(tk.doneAt||tk.at)}`:tk.by?`Confié à <b>${esc(tk.who)}</b> par ${esc(tk.by)} à ${esc(tk.at)}`:`Pris en charge par <b>${esc(tk.who)}</b> à ${esc(tk.at)}`;}
function kAssign(key,role){const p=PEOPLE[role];if(!p)return;const me=PEOPLE[S.user].n,prev=S.kTake[key];
  S.kTake[key]=p.n===me?{who:me,at:kNowTime()}:{who:p.n,at:kNowTime(),by:me};if(prev&&prev.done){S.kTake[key].done=true;S.kTake[key].doneAt=prev.doneAt;}}
/* Le menu « ⋯ » d'une ligne */
function kMenuHTML(key){
  if(key==='__bulk__')return kBulkMenuHTML();
  const it=kFind(key);if(!it)return '';
  const tk=it.take,me=PEOPLE[S.user].n,L=it.L,owner=tk?tk.who:me;
  const snz=!tk&&!kUrgent(it)?kSnzOpts().map(([l,t,h])=>`<button type="button" role="menuitem" class="km-i" data-ksnz="${esc(key)}|${t}">${ic('clock',15)}<span>${l}</span><span class="km-t">${h}</span></button>`).join(''):'';
  const ppl=Object.entries(PEOPLE).filter(([,p])=>p.n!==owner).map(([r,p])=>`<button type="button" role="menuitem" class="km-i" data-kassign="${esc(key)}|${r}">${ic('user',15)}<span>${p.n===me?'Moi':esc(p.n)}</span><span class="km-t">${p.n===me?esc(p.n):esc(p.t||'')}</span></button>`).join('');
  const call=L.client&&L.tel?`<div class="km-sep" role="separator"></div><button type="button" role="menuitem" class="km-i" data-kcall="${esc(L.client)}|${esc(L.tel)}">${ic(kHoverOK()?'copy':'phone',15)}<span>${kHoverOK()?'Copier le numéro du client':'Appeler le client'}</span><span class="km-t">${esc(L.tel)}</span></button>`:'';
  return `<div class="km" role="menu" aria-label="Plus d’actions · ${esc(it.name)}">
    ${snz?`<div class="km-h" role="presentation">Plus tard</div>${snz}`:!tk?`<p class="km-note">${ic('alert',14)}<span>Urgent : à traiter maintenant, pas plus tard.</span></p>`:''}
    ${ppl?`<div class="km-h" role="presentation">${tk?'Confier plutôt à':'Confier à'}</div>${ppl}`:''}${call}<div class="km-sep" role="separator"></div><button type="button" role="menuitem" class="km-i" data-kresume="${esc(key)}">${ic(kHoverOK()?'copy':'share',15)}<span>${kHoverOK()?`Copier le résumé`:'Partager le résumé'}</span><span class="km-t">pour un SMS</span></button></div>`;}

/* ---------- Garder sa place dans la liste après une action ---------- */
const KROWS='.kv-list .kv-it';
function kFocusRow(r){if(!r)return;r.focus({preventScroll:true});r.scrollIntoView({block:'nearest'});}
function kKeepFocus(key,fn){
  const ae=document.activeElement,had=!!(ae&&ae!==document.body&&(ae.closest('.kv-it')||(KPOP.el&&KPOP.el.contains(ae))));
  const i=[...document.querySelectorAll(KROWS)].findIndex(r=>r.dataset.kkey===key);
  fn();if(!had)return;
  const n=[...document.querySelectorAll(KROWS)];kFocusRow(n.find(r=>r.dataset.kkey===key)||n[Math.min(Math.max(i,0),n.length-1)]);}

/* ---------- L'aide des raccourcis ---------- */
function kHelp(open){
  let el=document.getElementById('khelp');
  if(open===false){if(el&&!el.hidden){el.hidden=true;el.innerHTML='';const b=document.querySelector('[data-khelp]');if(kHelp._back&&kHelp._back.isConnected)kHelp._back.focus();else if(b)b.focus();}return;}
  if(!el){el=document.createElement('div');el.id='khelp';document.body.appendChild(el);}
  kHelp._back=document.activeElement;kPopClose();
  const mod=kMac()?'⌘':'Ctrl';
  const K=[['1 2 3','Vue d’ensemble, À traiter, Le parc'],['J K|↓ ↑','Passer d’une ligne à l’autre'],['Entrée','Faire l’action conseillée'],['O','Je m’en occupe'],['F','Marquer comme fait'],['R','Reporter à plus tard'],['C','Confier à un collègue'],['I','Pourquoi ?'],['X','Ignorer une suggestion'],['P','Aperçu du bateau'],['Espace','Cocher la ligne, pour agir sur plusieurs'],[mod+' Z','Annuler la dernière action'],['/|'+mod+' K','Rechercher un bateau et faire son action'],['?','Afficher cette aide'],['Échap','Fermer']];
  el.hidden=false;
  el.innerHTML=`<div class="pm-scrim" data-khelpx></div><section class="pm khelp" role="dialog" aria-modal="true" aria-labelledby="khelpt">
    <div class="pm-h"><div><h3 id="khelpt">Raccourcis clavier</h3><div class="muted" style="font-size:13px">Dans la liste « À traiter » et sur la page d’un bateau. Survolez un nom de bateau ou un chiffre pour un aperçu.</div></div><button type="button" class="btn btn-ghost btn-sm btn-icon" data-khelpx aria-label="Fermer" title="Fermer">${ic('x',18)}</button></div>
    <div class="pm-b"><dl class="khk">${K.map(([k,l])=>`<div><dt>${k.split('|').map(g=>g.split(' ').map(x=>`<kbd>${x}</kbd>`).join('')).join('<span>ou</span>')}</dt><dd>${l}</dd></div>`).join('')}</dl></div></section>`;
  kTypo(el);el.querySelector('.pm-h [data-khelpx]').focus();}

/* ---------- Clics ---------- */
document.addEventListener('click',e=>{
  const m=e.target.closest('[data-kmenu]');if(m){const an=KPOP.el&&KPOP.el.contains(m)?KPOP.anchor:m;if(KPOP.anchor===an&&kPopOn()&&KPOP.key==='menu:'+m.dataset.kmenu)kPopClose();else if(an)kPopOpen(an,'menu:'+m.dataset.kmenu,{sticky:true,click:true,focus:true});return;}
  const z=e.target.closest('[data-ksnz]');if(z&&z.dataset.ksnz.startsWith('__bulk__|')){kBulk('snz',+kLast(z.dataset.ksnz)[1]);return;}if(z){const [k,t]=kLast(z.dataset.ksnz),it=kFind(k),p=S.kSnooze[k];
    kKeepFocus(k,()=>{S.kSnooze[k]=+t;render();});
    kToast(`Reporté ${kSnzLbl(+t)}${it?' · '+it.name:''}`,()=>{if(p)S.kSnooze[k]=p;else delete S.kSnooze[k];render();});return;}
  const uz=e.target.closest('[data-kunsnz]');if(uz){const k=uz.dataset.kunsnz,p=S.kSnooze[k];delete S.kSnooze[k];render();kToast('Remis dans la liste',()=>{S.kSnooze[k]=p;render();});return;}
  const as=e.target.closest('[data-kassign]');if(as&&as.dataset.kassign.startsWith('__bulk__|')){kBulk('assign',kLast(as.dataset.kassign)[1]);return;}if(as){const [k,r]=kLast(as.dataset.kassign),it=kFind(k),u0=kSnapTake(k),pz=S.kSnooze[k],mine=PEOPLE[r].n===PEOPLE[S.user].n;
    kKeepFocus(k,()=>{kAssign(k,r);delete S.kSnooze[k];render();});
    kToast(`${mine?'Vous vous en occupez':'Confié à '+PEOPLE[r].n}${it?' · '+it.name:''}`,()=>{if(pz)S.kSnooze[k]=pz;u0();});return;}
  if(e.target.closest('[data-khelpx]')){kHelp(false);return;}
  if(e.target.closest('[data-khelp]')){kHelp();return;}
});

/* ---------- Clavier ---------- */
document.addEventListener('keydown',e=>{
  const help=document.getElementById('khelp');
  if(help&&!help.hidden){if(e.key==='Escape'||e.key==='?'){e.preventDefault();e.stopImmediatePropagation();kHelp(false);}else if(e.key==='Tab'){e.preventDefault();const b=help.querySelector('.pm-h [data-khelpx]');if(b)b.focus();}return;}
  if(kPopOn()&&KPOP.el.contains(document.activeElement)){
    if(KPOP.key.startsWith('menu:')&&['ArrowDown','ArrowUp','Home','End'].includes(e.key)){
      const f=[...KPOP.el.querySelectorAll('[role=menuitem]')];if(!f.length)return;const i=f.indexOf(document.activeElement);e.preventDefault();
      f[e.key==='Home'?0:e.key==='End'?f.length-1:e.key==='ArrowDown'?(i+1)%f.length:(i-1+f.length)%f.length].focus();}
    return;}
  if(kTyping()||e.ctrlKey||e.metaKey||e.altKey)return;
  const cm=document.getElementById('kcmodal');if(cm&&!cm.hidden)return;
  if(e.key==='?'){if(route()==='capteurs'){e.preventDefault();kHelp();}return;}
  const rows=[...document.querySelectorAll(KROWS)];if(!rows.length)return;
  const ae=document.activeElement,cur=ae&&ae.closest?ae.closest('.kv-it'):null,k=e.key.length===1?e.key.toLowerCase():e.key;
  if(k==='j'||k==='k'||(cur&&(k==='ArrowDown'||k==='ArrowUp'))){
    e.preventDefault();const i=cur?rows.indexOf(cur):-1,down=k==='j'||k==='ArrowDown';
    kFocusRow(rows[down?Math.min(rows.length-1,i+1):Math.max(0,i-1)]);return;}
  if(!cur)return;
  const key=cur.dataset.kkey,press=b=>{if(!b)return false;e.preventDefault();kKeepFocus(key,()=>b.click());return true;};
  if(k==='Enter'){if(ae===cur)press(cur.querySelector('[data-kact]'));return;}
  if(k==='o'){press(cur.querySelector('[data-ktake]'));return;}
  if(k==='f'){if(press(cur.querySelector('[data-kdone]')))return;const it=kFind(key);
    if(it&&!it.take){e.preventDefault();const u=kSnapTake(key);kKeepFocus(key,()=>{kTake(key,true);render();});kToast('Marqué comme fait · '+it.name,u);}return;}
  if(k==='i'){press(cur.querySelector('[data-kwhy]'));return;}
  if(k==='x'){press(cur.querySelector('[data-aihide]'));return;}
  if(k==='r'||k==='c'){const m=cur.querySelector('[data-kmenu]');if(!m)return;e.preventDefault();kPopOpen(m,'menu:'+key,{sticky:true,click:true});
    const t=KPOP.el.querySelector(k==='r'?'[data-ksnz]':'[data-kassign]')||KPOP.el.querySelector('[role=menuitem]');if(t)t.focus({preventScroll:true});return;}
},true);
/* ======================= Kix v10 · tour 3 : les graphiques mènent à l'action =======================
   Cliquer (ou toucher) une marque ouvre la liste des bateaux concernés, chacun avec son action :
   · un jour du calendrier des sorties → les bateaux sortis ce jour-là ;
   · une zone de tension des batteries → les bateaux de la zone (un point → l'aperçu du bateau) ;
   · un jour de coup de vent → les ports exposés avec la capitainerie à appeler, et les bateaux en mer ;
   · un segment des boîtiers → les bateaux en retard, aux capteurs muets ou sans boîtier.
   Les zones, le jour de coup de vent et les segments se prennent aussi au clavier (Tab, Entrée). */
function kRowsMap(){const m={};fleetRows(KALL).forEach(r=>{m[r.id]=r.w});return m;}
/* L'action d'un bateau : sa première action ouverte, sinon le numéro du client */
function kBoatAct(id){const its=kItems().filter(i=>i.id===id&&!i.take&&!i.snz),it=its.find(i=>i.kind==='now')||its[0];if(it)return kActBtn(it);const L=kLoc(id);return L.client&&L.tel?kTelBtn(L.client,L.tel):'';}
function kBRow(id,sub,dot,btn,link){return `<div class="kp-row"><i class="kp-dot ${dot}"></i><button type="button" class="kp-rt" ${link||`data-capcard="${id}"`}><b>${esc(kName(id))}</b><span>${sub}</span></button>${btn==null?kBoatAct(id):btn}</div>`;}
function kListBox(title,sub,rows,empty){return `<div class="kp-hh"><b>${title}</b><span class="kp-hn">${sub}</span></div>${rows?`<div class="kp-list">${rows}</div>`:`<p class="kp-empty">${empty}</p>`}`;}
const KBZ={crit:[0,11.8,'À plat','sous 11,8 V'],warn:[11.8,12.2,'Faible','de 11,8 à 12,2 V'],mid:[12.2,12.6,'Correcte','de 12,2 à 12,6 V'],ok:[12.6,99,'Chargée','12,6 V et plus'],low:[0,12.2,'Batteries faibles','sous 12,2 V']};
const kBattCls=v=>v<11.8?'s-crit':v<12.2?'s-warn':'s-ok';
function kListHTML(kind,arg){
  const W=kRowsMap();
  if(kind==='day'){const d=+arg,ids=Object.keys(REALS).filter(id=>RHIST[id]&&kSiteOk(id)&&(kRealEng(id)||new Set()).has(d));
    return kListBox(esc(kDayWd(d)),kPlur(ids.length,'bateau sorti','bateaux sortis'),ids.map(id=>kBRow(id,esc(kWhere(kLoc(id),true)),kDotCls(W[id]))).join(''),'Aucune sortie ce jour-là.');}
  if(kind==='batt'){const Z=KBZ[arg];if(!Z)return '';
    const B=withData().filter(b=>kSiteOk(b.id)&&V[b.id].battS!=null&&V[b.id].battS>=Z[0]&&V[b.id].battS<Z[1]).sort((a,b)=>V[a.id].battS-V[b.id].battS);
    const rows=B.slice(0,12).map(b=>{const v=V[b.id];return kBRow(b.id,`${nf(v.battS,1)} V · ${v.quai===false?'sans prise de quai':'prise de quai branchée'} · ${esc(kWhere(kLoc(b.id),true))}`,kBattCls(v.battS))}).join('')+(B.length>12?`<p class="kp-empty">Et ${kPlur(B.length-12,'autre bateau','autres bateaux')}.</p>`:'');
    return kListBox(`${Z[2]} · ${Z[3]}`,kPlur(B.length,'bateau','bateaux'),B.length?rows:'','Aucun bateau dans cette zone.');}
  if(kind==='wx'){const i=+arg,sites=S.ksite==='all'?KSITES.map(s=>s.id):[S.ksite],g=s=>(KWX[s]||KWX.sg)[i],storm=sites.filter(s=>g(s)>=30),kn=Math.max(...sites.map(g));
    const ids=[...withData().map(b=>b.id),...Object.keys(REALS)].filter(id=>{const L=kLoc(id);return storm.includes(L.site.id)&&(L.k==='port'||L.k==='mer')});
    const risky=id=>V[id]&&(V[id].quai===false||V[id].battS<12.2),byPort={};
    ids.filter(id=>kLoc(id).k==='port').forEach(id=>{const p=kLoc(id).port.id;(byPort[p]=byPort[p]||[]).push(id)});
    let rows=Object.entries(byPort).sort((a,b)=>b[1].length-a[1].length).map(([pid,L])=>{const p=KPORTS.find(x=>x.id===pid),cs=kContacts(pid),c=cs.find(x=>x.t==='capitainerie')||cs[0],r=L.filter(risky);
      const btn=c?`<button type="button" class="btn btn-out btn-xs" data-kcall="${esc(c.n)}|${esc(c.tel)}" aria-label="${kHoverOK()?'Copier le numéro':'Appeler'} : ${esc(c.n)}, ${esc(c.tel)}" ${kTip(c.n,c.tel)}>${ic('phone',14)} ${c.t==='capitainerie'?'Capitainerie':esc(KCTYPES[c.t]||'Appeler')}</button>`
        :`<button type="button" class="btn btn-ghost btn-xs" data-kcadd2="${pid}" aria-label="Ajouter un contact pour ${esc(p.c)}">${ic('phone',14)} Ajouter</button>`;
      return `<div class="kp-row kp-port"><span class="kp-pi ${r.length?'warn':''}">${ic('anchor',15)}</span><button type="button" class="kp-rt" data-kcm="${pid}"><b>${esc(p.n)}</b><span>${kPlur(L.length,'bateau','bateaux')}${r.length?` · à vérifier : ${esc(kNames(r.map(kName)))}`:''}</span></button>${btn}</div>`;}).join('');
    const sea=ids.filter(id=>kLoc(id).k==='mer');
    if(sea.length)rows+=`<div class="kp-sub">En mer : à faire rentrer avant</div>`+sea.map(id=>{const L=kLoc(id);return kBRow(id,`${esc(lc1(L.zone))}${L.client?' · '+esc(L.client)+' à bord':''}`,kDotCls(W[id]),L.client?kTelBtn(L.client,L.tel):'')}).join('');
    return kListBox(`${KWDL[i]} · rafales ${kn} nœuds`,kPlur(ids.length,'bateau exposé','bateaux exposés'),rows,'Pas de coup de vent ce jour-là.');}
  if(kind==='box'){
    if(arg==='late'){const L=withData().filter(b=>kSiteOk(b.id)&&V[b.id].gsm<=1);return kListBox('Boîtiers en retard',kPlur(L.length,'bateau','bateaux'),L.map(b=>kBRow(b.id,`réseau faible · dernier envoi ${esc(V[b.id].lastSeen)}`,kDotCls(W[b.id]))).join(''),'Aucun boîtier en retard.');}
    if(arg==='mute'){const L=Object.keys(REALS).filter(id=>kSiteOk(id)&&aiFor(id).some(s=>s.type==='silent'));return kListBox('Capteurs muets',kPlur(L.length,'bateau','bateaux'),L.map(id=>kBRow(id,esc(aiFor(id).find(x=>x.type==='silent').t),kDotCls(W[id]))).join(''),'Aucun capteur muet.');}
    if(arg==='nob'){const L=S.boats.filter(b=>NOBOX[b.id]&&kSiteOk(b.id));return kListBox('Sans boîtier actif',kPlur(L.length,'bateau','bateaux'),L.map(b=>kBRow(b.id,`${esc(b.status||'—')} · ${esc(kWhere(kLoc(b.id),true))}`,'s-none','',`data-cfiche="${b.id}"`)).join(''),'Aucun bateau sans boîtier.');}}
  return '';}

/* ---------- Ouvrir au clic (ou au toucher), refermer en recliquant ---------- */
document.addEventListener('click',e=>{
  const l=e.target.closest('[data-klist]');if(l){if(KPOP.anchor===l&&kPopOn())kPopClose();else kPopOpen(l,'list:'+l.dataset.klist,{sticky:true,click:true,focus:e.detail===0});return;}
  const p=e.target.closest('[data-kpeekc]');if(p){if(KPOP.anchor===p&&kPopOn())kPopClose();else kPopOpen(p,'peek:'+p.dataset.kpeekc,{sticky:true,click:true,focus:e.detail===0});return;}
});
/* Les marques focusables des graphiques (zones, jour de coup de vent, segments) s'ouvrent avec Entrée ou Espace */
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('[data-klist]:not(button),[data-kpeekc]:not(button)')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true,detail:0}));}});
/* ======================= Kix v10 · tour 4 : la carte et la liste du parc se répondent =======================
   · Survoler (ou parcourir au clavier) une ligne de la liste fait ressortir le bateau sur la carte, ou son groupe s'il est regroupé.
   · Survoler un bateau sur la carte éclaire sa ligne (la liste défile au besoin).
   · Cliquer un bateau sur la carte ouvre son aperçu (client, numéro, action) au lieu de quitter la carte ;
     cliquer un port ouvre ses contacts sur place. */
let KMAPM={},KMAPG=null;
function kMapHi(id,on,src){
  const row=document.querySelector(`.kv-mlr[data-capcard="${id}"]`);
  if(row&&src==='map'){row.classList.toggle('hi',on);
    if(on){const box=row.closest('.kv-mlb');if(box){const r=row.getBoundingClientRect(),b=box.getBoundingClientRect();if(r.top<b.top)box.scrollTop+=r.top-b.top-6;else if(r.bottom>b.bottom)box.scrollTop+=r.bottom-b.bottom+6;}}}
  const m=KMAPM[id];if(!m||!KMAPG)return;
  const vis=typeof KMAPG.getVisibleParent==='function'?KMAPG.getVisibleParent(m):m,el=vis&&vis.getElement&&vis.getElement();
  if(el)el.classList.toggle('kmhi',on);if(vis&&vis.setZIndexOffset)vis.setZIndexOffset(on?1000:0);}
function kMapPeek(id){
  const m=KMAPM[id],el=m&&m.getElement&&m.getElement(),a=el&&(el.querySelector('[data-kmk]')||el);if(!a)return;
  if(KPOP.anchor===a&&kPopOn()){kPopClose();return;}
  kPopOpen(a,'peek:'+id,{sticky:true,click:true});}
document.addEventListener('pointerover',e=>{const r=e.target.closest&&e.target.closest('.kv-mlr');if(r&&!r.contains(e.relatedTarget))kMapHi(r.dataset.capcard,true,'list');});
document.addEventListener('pointerout',e=>{const r=e.target.closest&&e.target.closest('.kv-mlr');if(r&&!r.contains(e.relatedTarget))kMapHi(r.dataset.capcard,false,'list');});
document.addEventListener('focusin',e=>{const r=e.target.closest&&e.target.closest('.kv-mlr');if(r)kMapHi(r.dataset.capcard,true,'list');});
document.addEventListener('focusout',e=>{const r=e.target.closest&&e.target.closest('.kv-mlr');if(r)kMapHi(r.dataset.capcard,false,'list');});
/* Le site et le thème choisis sont retenus d'une visite à l'autre */
function kRemember(k,v){try{localStorage.setItem(k,v)}catch(e){}}
/* ======================= Kix v10 · tour 5 : des survols qui informent =======================
   · « Pourquoi ? » : l'explication de l'assistant s'affiche au survol, sans déplier la ligne (cliquer la garde ouverte dans la liste).
   · Page d'un bateau : survoler un capteur montre sa tendance sur 7 jours (mini-courbe, plus bas et plus haut, seuil d'alerte) ;
     cliquer ouvre toujours la courbe complète. Au clavier : « p » sur un capteur. */
function kWhyHTML(key){
  const it=kFind(key);if(!it)return '';const a=it.act,others=(a.contacts||[]).filter(c=>c!==a.contact);
  return `<div class="kp-hh"><b class="kp-ai">${ic('sparkle',15)} Pourquoi ?</b><span class="kp-hn">${esc(it.name)}</span></div>
    <div class="kp-why"><p>${esc(it.why)}${it.others.length?` <span class="muted">Aussi : ${esc(it.others.join(', '))}.</span>`:''}</p>
    <div class="ki-adv">${ic('sparkle',15)}<span>${esc(a.adv)}</span></div>
    ${others.length?`<div class="ki-cts">${others.map(c=>`<button type="button" class="kct" data-kcall="${esc(c.n)}|${esc(c.tel)}">${ic('phone',13)} ${esc(kCtLabel(c))}</button>`).join('')}</div>`:''}</div>`;}
/* La tendance d'un capteur sur 7 jours */
function kTrendHTML(id,k){
  const X=XS[k];if(!X)return '';
  const t1=nowOf(id),t0=t1-168,P=[];for(let t=t0;t<=t1;t+=2){const v=xval(id,k,t);if(v!=null&&isFinite(v))P.push([t,v]);}
  const head=`<div class="kp-hh"><b>${esc(X.l)}</b>${P.length?`<span class="kp-hn">${esc(fv(k,P[P.length-1][1]))}</span>`:''}</div>`;
  if(P.length<2)return head+'<p class="kp-empty">Pas de valeur sur les 7 derniers jours.</p>';
  const w=300,h=72,x=t=>4+(t-t0)/(t1-t0)*(w-8),vs=P.map(p=>p[1]);let s=`<line x1="4" x2="${w-4}" y1="${h-4}" y2="${h-4}" class="base"/>`,stat='';
  if(X.bin){const y0=h-4,y1=14;let on=0;
    for(let i=0;i<P.length;i++)if(P[i][1]>=.5){on+=2;const xa=x(P[i][0]),xb=i<P.length-1?x(P[i+1][0]):xa+2;s+=`<rect x="${f1(xa)}" y="${y1}" width="${f1(Math.max(1.5,xb-xa))}" height="${y0-y1}" class="bar" style="fill:var(${X.c})"/>`;}
    stat=on?`${X.bin[1]} : ${kPlur(on,'heure')} sur 7 jours`:`${X.bin[0]} pendant 7 jours`;}
  else{let lo=Math.min(...vs),hi=Math.max(...vs);if(X.thr!=null){lo=Math.min(lo,X.thr);hi=Math.max(hi,X.thr);}const pad=(hi-lo)*.15||1;lo-=pad;hi+=pad;
    const y=v=>8+(1-(v-lo)/(hi-lo))*(h-16),pts=P.map(p=>[x(p[0]),y(p[1])]),line=kSmooth(pts),e=pts[pts.length-1];
    if(X.thr!=null)s+=`<line x1="4" x2="${w-4}" y1="${f1(y(X.thr))}" y2="${f1(y(X.thr))}" class="th"/><text x="6" y="${f1(y(X.thr)-4)}" text-anchor="start" class="thl">${esc(fv(k,X.thr))}</text>`;
    s+=`<path d="${line}L${f1(e[0])} ${h-4}L${f1(pts[0][0])} ${h-4}Z" class="ar" style="fill:var(${X.c})"/><path d="${line}" class="ln" style="stroke:var(${X.c})"/><circle cx="${f1(e[0])}" cy="${f1(e[1])}" r="3.5" class="end" style="fill:var(${X.c})"/>`;
    stat=`De ${fv(k,Math.min(...vs))} à ${fv(k,Math.max(...vs))}`;}
  /* Un bateau réel sans historique : la courbe est un exemple, on le dit */
  if(X.real&&!RHIST[id])stat+=' · courbe d’exemple';
  return `${head}<div class="kt-svg"><svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(X.l)} sur 7 jours : ${esc(stat)}">${s}</svg></div>
    <div class="kt-st"><span>${esc(stat)}</span><span class="muted">7 derniers jours</span></div><p class="kt-hint">Cliquez pour la courbe complète.</p>`;}
/* ======================= Kix v10 · tour 6 : agir sur plusieurs lignes, « Pour moi », ce qu'on vous a confié =======================
   · Cocher des lignes (case au survol de l'icône, « Sélectionner » sur téléphone, Espace au clavier, Maj + clic pour une plage),
     puis : je m'en occupe, confier ou reporter, fait, ignorer. Une seule notification, un seul « Annuler » pour tout.
   · Le filtre « Pour moi » : ce que vous avez pris ou ce qu'on vous a confié.
   · En changeant de profil : « 2 actions vous ont été confiées par Laurine G. · Voir ». */
S.kSel=S.kSel||new Set();S.kSelMode=!!S.kSelMode;let KSEL_LAST=null;
const KAFTER=[];
const kMine=i=>!!(i.take&&!i.take.done&&i.take.who===PEOPLE[S.user].n);
const kSelCls=()=>S.kSel.size||S.kSelMode?'selmode':'';
function kSelItems(){return [...S.kSel].map(kFind).filter(Boolean);}
function kSelSet(keys,on){keys.forEach(k=>on?S.kSel.add(k):S.kSel.delete(k));}
function kSelFocus(k,check){render();const el=document.querySelector(check?`[data-ksel="${CSS.escape(k)}"]`:`.kv-list .kv-it[data-kkey="${CSS.escape(k)}"]`);if(el){el.focus({preventScroll:true});if(!check)el.scrollIntoView({block:'nearest'});}}
const kDoneTxt=n=>n>1?`${n} actions marquées comme faites`:'1 action marquée comme faite';
/* La barre d'actions de la sélection */
function kBulkBar(){
  const L=kSelItems();if(!L.length)return '';
  const allTaken=L.every(i=>i.take),anyAnt=L.some(i=>i.kind==='ant');
  return `<div class="kv-bulk" role="region" aria-label="Actions sur la sélection">
    <span class="kv-bn" aria-live="polite"><b>${L.length}</b> ${L.length>1?'sélectionnées':'sélectionnée'}</span>
    <span class="kv-ba">${allTaken?'':`<button type="button" class="btn btn-pri btn-sm" data-kbulk="take">${ic('check',15)} Je m’en occupe</button>`}<button type="button" class="btn btn-out btn-sm" data-kmenu="__bulk__" aria-haspopup="menu" aria-expanded="false">${ic('users',15)} Confier ou reporter</button><button type="button" class="btn btn-out btn-sm" data-kbulk="done">${ic('check',15)} Fait</button>${anyAnt?`<button type="button" class="btn btn-out btn-sm" data-kbulk="hide">${ic('x',15)} Ignorer</button>`:''}</span>
    <span class="kv-bx"><button type="button" class="linkbtn" data-kbulk="all">Tout sélectionner</button><button type="button" class="kv-ib" data-kbulk="none" aria-label="Annuler la sélection" ${kTip('Annuler la sélection','Échap')}>${ic('x',16)}</button></span></div>`;}
/* Le menu « Confier ou reporter » de la sélection */
function kBulkMenuHTML(){
  const L=kSelItems();if(!L.length)return '';const keep=L.filter(i=>kUrgent(i)||i.take).length,me=PEOPLE[S.user].n;
  const snz=keep<L.length?kSnzOpts().map(([l,t,h])=>`<button type="button" role="menuitem" class="km-i" data-ksnz="__bulk__|${t}">${ic('clock',15)}<span>${l}</span><span class="km-t">${h}</span></button>`).join(''):'';
  const ppl=Object.entries(PEOPLE).map(([r,p])=>`<button type="button" role="menuitem" class="km-i" data-kassign="__bulk__|${r}">${ic('user',15)}<span>${p.n===me?'Moi':esc(p.n)}</span><span class="km-t">${p.n===me?esc(p.n):esc(p.t||'')}</span></button>`).join('');
  return `<div class="km" role="menu" aria-label="Confier ou reporter ${kPlur(L.length,'ligne','lignes')}">
    ${snz?`<div class="km-h" role="presentation">Reporter${keep?` (sauf ${kPlur(keep,'urgence ou prise en charge','urgences ou prises en charge')})`:''}</div>${snz}`:`<p class="km-note">${ic('alert',14)}<span>Urgences ou actions déjà prises : rien à reporter.</span></p>`}
    <div class="km-h" role="presentation">Confier à</div>${ppl}<div class="km-sep" role="separator"></div><button type="button" role="menuitem" class="km-i" data-kresume="__bulk__">${ic(kHoverOK()?'copy':'share',15)}<span>${kHoverOK()?`Copier le résumé des ${L.length} actions`:'Partager le résumé'}</span><span class="km-t">pour un SMS</span></button></div>`;}
/* Appliquer une action à toute la sélection, avec un seul « Annuler » */
function kBulk(kind,arg){
  if(kind==='all'){document.querySelectorAll('.kv-list .kv-it').forEach(r=>S.kSel.add(r.dataset.kkey));render();return;}
  if(kind==='none'){S.kSel.clear();S.kSelMode=false;render();return;}
  const L=kSelItems();if(!L.length)return;
  const keys=L.map(i=>i.key),pt={},pz={},ph={...S.aiHide};keys.forEach(k=>{pt[k]=S.kTake[k]?{...S.kTake[k]}:null;pz[k]=S.kSnooze[k];});
  const undo=()=>{keys.forEach(k=>{if(pt[k])S.kTake[k]=pt[k];else delete S.kTake[k];if(pz[k])S.kSnooze[k]=pz[k];else delete S.kSnooze[k];});S.aiHide=ph;render();};
  let msg='';
  if(kind==='take'){const A=L.filter(i=>!i.take);A.forEach(i=>kTake(i.key));msg=`Vous vous occupez de ${kPlur(A.length,'action','actions')}`;}
  else if(kind==='done'){L.forEach(i=>kTake(i.key,true));msg=kDoneTxt(L.length);}
  else if(kind==='hide'){const A=L.filter(i=>i.kind==='ant');A.forEach(i=>{S.aiHide[i.id+'|'+i.ai.type]=true});msg=kPlur(A.length,'suggestion ignorée','suggestions ignorées');}
  else if(kind==='snz'){const A=L.filter(i=>!kUrgent(i)&&!i.take);A.forEach(i=>{S.kSnooze[i.key]=arg});msg=`${A.length>1?A.length+' actions reportées':'1 action reportée'} ${kSnzLbl(arg)}`;}
  else if(kind==='assign'){const p=PEOPLE[arg];if(!p)return;L.forEach(i=>{kAssign(i.key,arg);delete S.kSnooze[i.key]});msg=p.n===PEOPLE[S.user].n?`Vous vous occupez de ${kPlur(L.length,'action','actions')}`:`${L.length>1?L.length+' actions confiées':'1 action confiée'} à ${p.n}`;}
  S.kSel.clear();S.kSelMode=false;render();kToast(msg,undo);}
/* En changeant de profil : ce qu'on vous a confié */
function kAssignNotice(){
  const me=PEOPLE[S.user].n,L=Object.values(S.kTake).filter(t=>t.by&&t.who===me&&!t.done&&!t.seen);if(!L.length)return;
  const by=[...new Set(L.map(t=>t.by))];L.forEach(t=>{t.seen=true});
  kToast(`${L.length>1?L.length+' actions vous ont été confiées':'1 action vous a été confiée'} par ${kNames(by)}`,()=>{S.ktab='traiter';S.kf='mine';S.capBoat=null;S.kSel.clear();if(route()!=='capteurs')location.hash='#capteurs';else render();},'Voir');}
/* Clics : cases, barre d'actions, mode sélection */
document.addEventListener('click',e=>{
  const c=e.target.closest('[data-ksel]');if(c){const k=c.dataset.ksel,on=c.checked;
    if(e.shiftKey&&KSEL_LAST&&KSEL_LAST!==k){const R=[...document.querySelectorAll('.kv-list .kv-it')].map(r=>r.dataset.kkey),a=R.indexOf(KSEL_LAST),b=R.indexOf(k);kSelSet(a>=0&&b>=0?R.slice(Math.min(a,b),Math.max(a,b)+1):[k],on);}
    else kSelSet([k],on);
    KSEL_LAST=k;kSelFocus(k,true);return;}
  const b=e.target.closest('[data-kbulk]');if(b){kBulk(b.dataset.kbulk);return;}
  if(e.target.closest('[data-kselmode]')){if(S.kSelMode||S.kSel.size){S.kSelMode=false;S.kSel.clear();}else S.kSelMode=true;render();return;}
});
/* Clavier : Espace coche la ligne qui a le focus, Échap vide la sélection */
document.addEventListener('keydown',e=>{
  if(kTyping()||e.ctrlKey||e.metaKey||e.altKey||(kPopOn()&&KPOP.el.contains(document.activeElement)))return;
  const help=document.getElementById('khelp'),cm=document.getElementById('kcmodal');if((help&&!help.hidden)||(cm&&!cm.hidden))return;
  const ae=document.activeElement,cur=ae&&ae.closest?ae.closest('.kv-list .kv-it'):null;
  if(e.key===' '&&cur&&ae===cur&&cur.querySelector('[data-ksel]')){e.preventDefault();const k=cur.dataset.kkey;kSelSet([k],!S.kSel.has(k));KSEL_LAST=k;kSelFocus(k,false);return;}
  if(e.key==='Escape'&&(S.kSel.size||S.kSelMode)&&!kPopOn()){e.preventDefault();S.kSel.clear();S.kSelMode=false;render();if(cur){const r=document.querySelector(`.kv-list .kv-it[data-kkey="${CSS.escape(cur.dataset.kkey)}"]`);if(r)r.focus({preventScroll:true});}}
},true);
/* Après chaque rendu : la notification remonte au-dessus de la barre d'actions quand elle est là */
KAFTER.push(()=>document.body.classList.toggle('kbulk-on',!!document.querySelector('.kv-bulk')));
/* ======================= Kix v10 · tour 7 : au doigt, sur téléphone =======================
   · Pas de survol au doigt : un appui long (un peu moins d'une demi-seconde) sur un nom de bateau, un chiffre ou un capteur
     ouvre la même fenêtre qu'au survol. Un appui court garde son effet habituel (ouvrir la page).
   · Sur petit écran, toutes les fenêtres s'ouvrent en bas de l'écran, à portée du pouce, avec un bouton pour fermer.
   · La première fois, une astuce le dit. */
const kSheet=()=>innerWidth<=640;
const kKeyFor=a=>a.dataset.kpeek?'peek:'+a.dataset.kpeek:a.dataset.ktrend?'trend:'+a.dataset.ktrend:'hov:'+a.dataset.khov;
function kScrim(on){let s=document.getElementById('kpop-scrim');
  if(on&&!s){s=document.createElement('div');s.id='kpop-scrim';document.body.appendChild(s);}
  if(s)s.hidden=!on;document.body.classList.toggle('ksheet-on',!!on);}
const kGrab=()=>kSheet()?`<div class="kp-grab"><span aria-hidden="true"></span><button type="button" class="kp-x" data-kpclose aria-label="Fermer">${ic('x',18)}</button></div>`:'';
/* L'appui long */
let KLP=null;
const KLPSEL='[data-kpeek],[data-khov],[data-ktrend]';
document.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch')return;const a=e.target.closest&&e.target.closest(KLPSEL);if(!a)return;
  if(KLP)clearTimeout(KLP.t);
  KLP={a,x:e.clientX,y:e.clientY,fired:false,t:setTimeout(()=>{if(!KLP||!a.isConnected)return;KLP.fired=true;try{if(navigator.vibrate)navigator.vibrate(10)}catch(_){}
    kPopOpen(a,kKeyFor(a),{sticky:true,click:true});},450)};});
document.addEventListener('pointermove',e=>{if(KLP&&!KLP.fired&&Math.hypot(e.clientX-KLP.x,e.clientY-KLP.y)>10){clearTimeout(KLP.t);KLP=null;}},{passive:true});
document.addEventListener('pointerup',()=>{if(KLP&&!KLP.fired){clearTimeout(KLP.t);KLP=null;}});
document.addEventListener('pointercancel',()=>{if(KLP){clearTimeout(KLP.t);KLP=null;}});
/* Après un appui long, le « clic » qui suit ne doit pas ouvrir la page */
document.addEventListener('click',e=>{if(KLP&&KLP.fired&&KLP.a.contains(e.target)){e.preventDefault();e.stopImmediatePropagation();KLP=null;}},true);
document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest(KLPSEL)&&!kHoverOK())e.preventDefault();});
document.addEventListener('click',e=>{if(e.target.closest('[data-kpclose]'))kPopClose();});
/* La première fois sur un téléphone, une astuce */
KAFTER.push(()=>{if(kHoverOK()||route()!=='capteurs'||S.capBoat)return;let seen=true;try{seen=!!localStorage.getItem('sp-kix-lphint');if(!seen)localStorage.setItem('sp-kix-lphint','1')}catch(e){}
  if(!seen)setTimeout(()=>kToast('Astuce : appuyez longuement sur un nom de bateau ou sur un chiffre pour l’aperçu et les actions.',null,null,'info'),900);});
/* ======================= Kix v10 · tour 8 : la recherche mène à l'action =======================
   Taper le nom d'un bateau, d'un client ou un problème (« batterie », « cale ») propose d'abord l'action conseillée :
   Entrée appelle (le numéro est copié), envoie le technicien ou ouvre le message prérempli, comme le bouton de la liste.
   Une action déjà prise en charge propose « Marquer comme fait ». */
function kSearchAct(it){
  const a=it.act,num=a.type==='callSite'?a.contact.tel:a.type==='callClient'?it.L.tel:'';
  if(it.take)return {i:'check',h:`<b>${esc(it.name)}</b> · ${esc(lc1(it.t))}`,sub:`Pris en charge par ${esc(it.take.who)} · Entrée : marquer comme fait`,st:'ok',go:()=>{const u=kSnapTake(it.key);kTake(it.key,true);render();kToast('Marqué comme fait · '+it.name,u);}};
  return {i:kActIcon(a),h:`${esc(a.main)} · <b>${esc(it.name)}</b>`,sub:`${esc(it.t)}${num?' · '+esc(num):''}${kUrgent(it)?' · urgent':''}`,st:it.kind==='now'?it.lvl:null,go:()=>kAct(it)};}
/* Les actions qui correspondent à la recherche (bateau, client, problème), les plus urgentes d'abord */
function kSearchItems(q){
  const n=x=>norm(String(x||''));
  return kItems().filter(i=>!(i.take&&i.take.done)&&!i.snz&&(n(i.name).includes(q)||n(i.t).includes(q)||(i.L.client&&n(i.L.client).includes(q))||(i.kind==='now'&&n(i.why).includes(q)))).slice(0,4);}
/* ======================= Kix v11 · tour 11 : écrire au client sans quitter la liste =======================
   « Prévenir le client », « Écrire pour son retour » et le bouton « Message » de l'aperçu ouvrent le message prérempli
   dans une petite fenêtre : on le relit, on le modifie, on l'envoie (Ctrl + Entrée) sans changer de page.
   L'action passe « prise en charge » ; « Annuler » retire le message et la prise en charge. */
function kMsgText(it){const L=it.L,b=boat(it.id)||{name:it.name},first=(L.client||'').split(' ')[0];
  const fact=lc1((kFirst(it.why)||it.t).replace(/\.$/,''));
  return it.act.type==='msgReturn'?`Bonjour ${first}, nos capteurs signalent sur ${b.name} : ${fact}. Rien d’urgent : passez nous voir à votre retour au port, nous nous en occupons. Bonne navigation !`
    :`Bonjour ${first}, en suivant les capteurs ${kDe(b.name)}, nous avons vu ceci : ${fact}. Voulez-vous que nous prenions rendez-vous pour nous en occuper ?`;}
const kMsgSel=t=>t.startsWith('it:')?`[data-kact="${t.slice(3)}"]`:`[data-kmsgb="${t.slice(2)}"]`;
function kMsgWho(t){const it=t.startsWith('it:')?kFind(t.slice(3)):null,id=it?it.id:t.slice(2),b=boat(id);return {it,id,b,L:kLoc(id)};}
function kMsgHTML(t){
  const {it,b,L}=kMsgWho(t);if(!b)return '';const who=L.client||b.owner;
  const txt=it?kMsgText(it):`Bonjour ${(L.client||'').split(' ')[0]}, `;
  return `<div class="kp-hh"><b class="kp-mh">${ic('send',15)} Message à ${esc(who)}</b><span class="kp-hn">${esc(b.name)}</span></div>
    <div class="kmsg"><textarea class="kmsg-t" rows="5" aria-label="Message à ${esc(who)}">${esc(txt)}</textarea>
    <div class="kmsg-a"><button type="button" class="linkbtn" data-kmsgfull="${esc(t)}">Ouvrir la conversation</button><span class="kmsg-k">${kMac()?'⌘':'Ctrl'} + Entrée</span><button type="button" class="btn btn-pri btn-sm" data-kmsgsend="${esc(t)}" data-knoclose>${ic('send',15)} Envoyer</button></div>
    ${it&&!it.take?'<p class="kmsg-n">À l’envoi, l’action passe « prise en charge » à votre nom.</p>':''}</div>`;}
/* Ouvrir (ou refermer) la fenêtre ; un bouton dans une autre fenêtre la remplace, accrochée au même endroit */
function kMsgOpen(btn,t){
  if(KPOP.key==='msg:'+t&&kPopOn()){kPopClose();return;}
  const anchor=KPOP.el&&KPOP.el.contains(btn)?KPOP.anchor:btn;
  setTimeout(()=>{if(!anchor||!anchor.isConnected)return;kPopOpen(anchor,'msg:'+t,{sticky:true,click:true});
    const ta=KPOP.el&&KPOP.el.querySelector('.kmsg-t');if(ta){ta.focus({preventScroll:true});ta.setSelectionRange(ta.value.length,ta.value.length);}},0);}
function kConv(b){let c=S.convs.find(x=>x.bid===b.id||x.boat===b.name);
  if(!c){c={id:'n'+Date.now(),name:b.owner,boat:b.name,bid:b.id,last:'',ago:'',date:'',msgs:[]};S.convs.unshift(c);}return c;}
function kMsgSend(t){
  const {it,b,L}=kMsgWho(t),ta=KPOP.el&&KPOP.el.querySelector('.kmsg-t'),v=(ta?ta.value:'').trim();
  if(!b)return;if(!v){if(ta)ta.focus();return;}
  const c=kConv(b),n=c.msgs.length,prev={last:c.last,ago:c.ago,date:c.date,unread:c.unread},u0=it&&!it.take?kSnapTake(it.key):null;
  c.msgs.push({me:true,t:v,h:'À l’instant',rt:null});c.last='Vous : '+v;c.ago='à l’instant';c.date='à l’instant';c.unread=false;
  if(u0)kTake(it.key);
  kPopClose();render();
  kToast(`Message envoyé à ${L.client||b.owner}`,()=>{c.msgs.splice(n,1);Object.assign(c,prev);if(u0)u0();else render();});}
/* « Ouvrir la conversation » : la page Messages, avec le texte en cours */
function kMsgFull(t){
  const {it,b}=kMsgWho(t),ta=KPOP.el&&KPOP.el.querySelector('.kmsg-t'),v=ta?ta.value:'';if(!b)return;
  if(it&&!it.take)kTake(it.key);kPopClose();goConv(b);setTimeout(()=>{const r=document.getElementById('reply');if(r){r.value=v;r.focus()}},180);}
document.addEventListener('click',e=>{
  const mb=e.target.closest('[data-kmsgb]');if(mb){kMsgOpen(mb,'b:'+mb.dataset.kmsgb);return;}
  const ms=e.target.closest('[data-kmsgsend]');if(ms){kMsgSend(ms.dataset.kmsgsend);return;}
  const mf=e.target.closest('[data-kmsgfull]');if(mf){kMsgFull(mf.dataset.kmsgfull);return;}
});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'&&e.target.classList&&e.target.classList.contains('kmsg-t')&&KPOP.key.startsWith('msg:')){e.preventDefault();kMsgSend(KPOP.key.slice(4));}});
/* ======================= Kix v11 · tour 12 : ajouter un contact sur place en trois champs =======================
   « Ajouter un contact pour Port-Joinville » (dans une action, la liste du coup de vent, la page d'un bateau) ouvre un petit
   formulaire au lieu de la grande fenêtre : type, nom, téléphone, Entrée. L'action conseillée se met à jour aussitôt
   (« Envoyer un technicien » devient « Appeler … ») ; « Annuler » retire le contact. */
function kTelFmt(t){const d=String(t||'').replace(/\D/g,'');return d.length===10&&d[0]==='0'?d.replace(/(\d\d)(?=\d)/g,'$1 ').trim():String(t||'').trim();}
function kCaddHTML(pid){
  const p=KPORTS.find(x=>x.id===pid);if(!p)return '';
  return `<div class="kp-hh"><b class="kp-mh">${ic('phone',15)} Contact sur place</b><span class="kp-hn">${esc(p.c)}</span></div>
    <form class="kcadd" data-kcaddf="${pid}" novalidate>
      <label class="kca-f"><span>Type</span><select name="t">${Object.entries(KCTYPES).map(([k,l])=>`<option value="${k}">${l}</option>`).join('')}</select></label>
      <label class="kca-f"><span>Nom</span><input name="n" autocomplete="off" placeholder="Ex. : Capitainerie de ${esc(p.c)}"></label>
      <label class="kca-f"><span>Téléphone</span><input name="tel" inputmode="tel" autocomplete="off" placeholder="02 51 00 00 00"></label>
      <p class="kca-e" role="alert" hidden></p>
      <div class="kmsg-a"><button type="button" class="linkbtn" data-kcm="${pid}">Tous les contacts du port</button><button type="submit" class="btn btn-pri btn-sm">Enregistrer</button></div>
    </form>`;}
/* Ouvrir une fenêtre-formulaire ; depuis une autre fenêtre, elle la remplace au même endroit */
function kFormOpen(btn,key,focusSel){
  if(KPOP.key===key&&kPopOn()){kPopClose();return;}
  const anchor=KPOP.el&&KPOP.el.contains(btn)?KPOP.anchor:btn;
  setTimeout(()=>{if(!anchor||!anchor.isConnected)return;kPopOpen(anchor,key,{sticky:true,click:true});const f=KPOP.el&&KPOP.el.querySelector(focusSel);if(f)f.focus({preventScroll:true});},0);}
function kCaddSave(form){
  const pid=form.dataset.kcaddf,p=KPORTS.find(x=>x.id===pid),t=form.elements.t.value,n=form.elements.n.value.trim(),tel=kTelFmt(form.elements.tel.value),err=form.querySelector('.kca-e');
  const bad=!n?'Indiquez un nom.':tel.replace(/\D/g,'').length<10?'Indiquez un numéro de téléphone complet (10 chiffres).':'';
  if(bad){err.textContent=bad;err.hidden=false;(n?form.elements.tel:form.elements.n).focus();return;}
  const L=(S.kc[pid]=S.kc[pid]||[]),c={t,n,tel};L.push(c);kSaveContacts();
  kPopClose();render();
  kToast(`Contact ajouté pour ${p?p.c:'le port'} : ${n}`,()=>{const i=L.indexOf(c);if(i>=0)L.splice(i,1);kSaveContacts();render();});}
document.addEventListener('click',e=>{const a=e.target.closest('[data-kcadd2]');if(a){kFormOpen(a,'cadd:'+a.dataset.kcadd2,'input[name="n"]');}});
document.addEventListener('submit',e=>{const f=e.target.closest&&e.target.closest('[data-kcaddf]');if(f){e.preventDefault();kCaddSave(f);}});
/* ======================= Kix v11 · tour 13 : le retour des actions reportées, les onglets au clavier =======================
   · Une action « Plus tard » qui arrive à son heure revient dans la liste et le dit : « De retour dans la liste · Voir ».
     Rien ne bouge pendant qu'on écrit ou qu'une fenêtre est ouverte : on attend le moment suivant.
   · 1, 2, 3 : Vue d'ensemble, À traiter, Le parc. */
const KSNZB=new Set();
function kSnzTick(){
  const now=Date.now(),back=Object.entries(S.kSnooze||{}).filter(([k,t])=>t<=now&&!KSNZB.has(k));if(!back.length)return;
  const cm=document.getElementById('kcmodal');if(kTyping()||(kPopOn()&&KPOP.el.contains(document.activeElement))||(cm&&!cm.hidden))return;
  back.forEach(([k])=>{KSNZB.add(k);delete S.kSnooze[k];});
  if(route()==='capteurs')render();else{if(typeof renderNav==='function')renderNav();kTopTodo();}
  const its=back.map(([k])=>kFind(k)).filter(i=>i&&!i.take);if(!its.length)return;
  kToast(its.length>1?`${its.length} actions reportées sont de retour dans la liste`:`De retour dans la liste : ${lc1(its[0].t)} · ${its[0].name}`,()=>{
    S.ktab='traiter';S.kf=null;S.capBoat=null;if(route()!=='capteurs')location.hash='#capteurs';else render();
    setTimeout(()=>{const r=document.querySelector(`.kv-list .kv-it[data-kkey="${CSS.escape(its[0].key)}"]`);if(!r)return;kFocusRow(r);r.classList.add('kflash');setTimeout(()=>r.classList.remove('kflash'),1700);},260);},'Voir');}
setInterval(kSnzTick,30000);
/* 1, 2, 3 : les onglets de la page Capteurs */
document.addEventListener('keydown',e=>{
  if(!/^[123]$/.test(e.key)||e.ctrlKey||e.metaKey||e.altKey||kTyping()||route()!=='capteurs')return;
  const help=document.getElementById('khelp'),cm=document.getElementById('kcmodal');if((help&&!help.hidden)||(cm&&!cm.hidden)||(kPopOn()&&KPOP.el.contains(document.activeElement)))return;
  e.preventDefault();kPopClose();S.ktab=['vue','traiter','parc'][+e.key-1];S.kf=null;S.capBoat=null;render();
  const t=document.getElementById('kvt-'+S.ktab);if(t)t.focus({preventScroll:true});document.getElementById('main').scrollTop=0;});
/* ======================= Kix v11 · tour 14 : transmettre une action à un collègue =======================
   · L'aperçu d'un bateau a son « ⋯ » : plus tard, confier à… sans passer par la liste.
   · « Copier le résumé » (menu ⋯, aussi pour une sélection) : bateau, endroit, problème, client et numéro, ce qu'il faut faire,
     prêt à coller dans un SMS ou un message à un technicien. Sur téléphone, le partage du téléphone s'ouvre. */
function kResume(it){
  const L=it.L,lines=[`${it.name} · ${kWhere(L)}`,`${it.t} : ${kFirst(it.why).replace(/\.$/,'')}`];
  if(L.client)lines.push(`Client : ${L.client}${L.city?' · '+L.city.n:''}${L.tel?' · '+L.tel:''}`);
  const a=it.act;lines.push(`À faire : ${a.main}${a.type==='callSite'&&a.contact?' ('+a.contact.tel+')':''}`);
  if(it.take)lines.push(`${it.take.done?'Fait':'Pris en charge'} par ${it.take.who} à ${it.take.doneAt||it.take.at}`);
  return lines.join('\n');}
function kResumeSend(key){
  const L=key==='__bulk__'?kSelItems():[kFind(key)].filter(Boolean);if(!L.length)return;
  const text=L.map(kResume).join('\n\n'),n=L.length;
  if(!kHoverOK()&&navigator.share){navigator.share({text}).catch(()=>{});return;}
  kCopy(text).then(ok=>kToast(ok?(n>1?`Résumé des ${n} actions copié : prêt à coller dans un SMS`:'Résumé copié : prêt à coller dans un SMS'):'Copie impossible : sélectionnez le texte à la main',null,null,ok?'copy':'info'));}
document.addEventListener('click',e=>{const r=e.target.closest('[data-kresume]');if(r)kResumeSend(r.dataset.kresume);});
/* ---------- Événements v4 ---------- */
document.addEventListener('click',e=>{
  if(e.target.closest('[data-krevall]')){S.kRevAll=!S.kRevAll;render();return;}
  const tb=e.target.closest('[data-ktab]');if(tb){S.ktab=tb.dataset.ktab;S.kf=null;render();return;}
  const th=e.target.closest('[data-kth]');if(th){S.kth=th.dataset.kth;kRemember('sp-kix-theme',S.kth);render();return;}
  const kw=e.target.closest('[data-kwhy]');if(kw){const k=kw.dataset.kwhy;S.kWhy[k]=!S.kWhy[k];render();return;}
  if(e.target.closest('[data-kfall]')){S.kSel.clear();S.kf=null;render();return;}
  const go=e.target.closest('[data-kgoto]');if(go){const [t,f]=go.dataset.kgoto.split('|');S.ktab=t;if(t==='parc'){S.kf=null;S.cf=f||'all';}else S.kf=f||null;S.capBoat=null;if(route()!=='capteurs'){location.hash='#capteurs';return;}render();document.getElementById('main').scrollTop=0;return;}
  if(e.target.closest('#ktodo')){S.ktab='traiter';S.kf=null;S.capBoat=null;if(route()!=='capteurs'){location.hash='#capteurs';return;}render();document.getElementById('main').scrollTop=0;return;}
  const kb=e.target.closest('[data-kbilan]');if(kb){const id=kb.dataset.kbilan,b=boat(id),txt=KBIL[id];if(!b||!txt){toast('Pas de client pour ce bateau');return;}goConv(b);setTimeout(()=>{const r=document.getElementById('reply');if(r){r.value=txt;r.focus()}},180);return;}
});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.kv-zd')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}));}});

/* ======================= Détail capteurs d'un bateau : résumé + journal, puis 5 familles ======================= */
const XROW=[
  {k:'gsm',n:'Réseau du boîtier',x:'sig'},
  {k:'hubB',n:'Batterie du boîtier',x:'hubB',main:v=>v.hubB+' %',st:v=>v.hubB<50?['warn','Boîtier sur batterie interne']:ST_OK('Alimenté')},
  {k:'sat',n:'Position GPS',x:'sat',main:v=>v.sat+' satellites',st:v=>v.sat<4?['warn','Position imprécise']:ST_OK('Position précise')},
  {k:'tc',n:'Température cabine',x:'temp',main:v=>v.tc+' °C',st:v=>v.tc<3?['warn','Risque de gel']:ST_OK('Normale')}
];
const CFAM=[
  {id:'systeme',l:'Système',sub:'Le boîtier Seanapps : réseau, alimentation, position',i:'wifi',rows:['gsm','hubB','sat']},
  {id:'energie',l:'Énergie',sub:'Batteries, courant du port, solaire',i:'zap',rows:['battS','battM','quai','sol']},
  {id:'securite',l:'Sécurité',sub:'Porte, présence, eau dans la cale, fumée',i:'shield',rows:['porte','mvt','cale','fumee']},
  {id:'environnement',l:'Environnement',sub:'L’air dans la cabine et la météo',i:'droplet',rows:['hum','tc','pres']},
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
  const row=(r,f,on,attr)=>`<button class="zrow ${on?'on':''}" ${attr} data-ktrend="${b.id}|${r.x}" aria-pressed="${on}">
      ${sDot(r.k,v,r.s[0],38)}
      <span class="zt"><b>${esc(r.n)}</b><span class="muted">${esc(r.s[1])}${(v.since||{})[r.k]?' · '+esc(v.since[r.k]):''}</span></span>
      <span class="zv"><b>${esc(r.main(v))}</b><span class="zst"><i style="background:${STC[r.s[0]]}"></i>${STL[r.s[0]]}</span></span>
    </button>`;
  const nextRev=v.next&&v.eh!=null?v.next-v.eh:null;
  const brief=`<section class="blk cbrief"><div class="row"><h4>En bref</h4>${stChip(boatState(b.id))}</div>
      <div class="kfacts"><div><span class="muted">Capteurs</span><b>${all.length-bad.length} / ${all.length} normaux</b></div><div><span class="muted">Dernier envoi</span><b>${esc(v.lastSeen)}</b></div>${nextRev!=null?`<div><span class="muted">Prochaine révision</span><b>dans ${nf(nextRev)} h moteur</b></div>`:''}<div><span class="muted">Prise de quai</span><b>${v.quai?'Branchée':'Débranchée'}</b></div></div>
      ${bad.length?`<div class="zlist cbad">${bad.map(r=>row(r,r.f,false,`data-csen="${r.x}" data-cfam="${r.f}"`)).join('')}</div>`:`<div class="cok">${ic('check',18)} Rien à signaler : tous les capteurs sont normaux.</div>`}
    </section>`;
  const jr=`<section class="blk"><h4>Journal de bord</h4><ol class="jrnl">${J.map(e=>`<li class="is-${e[2]}"><span class="jd">${esc(e[0])}</span><span>${esc(e[1])}</span></li>`).join('')}</ol></section>`;
  const famHTML=fams.map(f=>{const act=S.ex.grp===f.id,nb=f.rs.filter(r=>r.s[0]!=='ok').length,worst=f.rs.some(r=>r.s[0]==='crit')?'crit':nb?'warn':'ok';
    return `<section class="blk cfam" id="fam-${f.id}"><div class="row"><div><h4 class="fh4">${esc(f.l)}${infoFamBtn(f.id)}</h4><div class="muted" style="font-size:12.5px">${esc(f.sub)}</div></div>${worst==='ok'?`<span class="muted" style="font-size:12.5px">${f.rs.length} capteur${f.rs.length>1?'s':''} · tout est normal</span>`:stChip(worst)}</div>
      <div class="zlist cgrid">${f.rs.map(r=>row(r,f.id,act&&S.ex.show.includes(r.x),`data-csen="${r.x}" data-cfam="${f.id}"`)).join('')}</div>
      ${act&&S.ex.show.length?`<div id="explorer" class="cexp" data-boat="${b.id}">${explorerHTML(b.id)}</div>`:`<div class="muted chint">Touchez un capteur pour voir sa courbe${f.rs.length>1?', plusieurs pour les croiser':''}.</div>`}
    </section>`}).join('');
  return `${kFamHead(typeof note==='string'?note:'')}${famHTML}`;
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
const RHIST=typeof REAL_IMPORT!=='undefined'?REAL_IMPORT.history:{};
/* Kix : noms d'emprunt commençant par « DR » pour retrouver les bateaux aux données réelles (à la place du badge) */
const DR_NAMES={r1:'DR Grand Largue',r2:'DR Mistral',r3:'DR Sirocco',r4:'DR Ouessant',r5:'DR Belle-Île'};
Object.values(REALS).forEach(R=>{if(DR_NAMES[R.id])R.name=DR_NAMES[R.id]});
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
  return `<button class="zrow ${on?'on':''} ${x?'':'rnone'}" data-csen="${r.key}" data-cfam="${r.fam}" data-ktrend="${r.id}|${r.key}" aria-pressed="${on}">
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
    return `<section class="blk cfam" id="fam-${f.id}"><div class="row"><div><h4 class="fh4">${esc(f.l)}${infoFamBtn(f.id)}</h4><div class="muted" style="font-size:12.5px">${(n=>n+' capteur'+(n>1?'s':''))(f.rs.reduce((a,r)=>a+r.ids.length,0))}</div></div>${empty?'<span class="muted" style="font-size:12.5px">aucune valeur dans l’export</span>':worst==='ok'?'<span class="muted" style="font-size:12.5px">tout est normal</span>':stChip(worst)}</div>
      <div class="zlist cgrid">${f.rs.map(r=>rRow(r,act&&S.ex.show.includes(r.key))).join('')}</div>
      ${act&&S.ex.show.length?`<div id="explorer" class="cexp" data-boat="${id}">${explorerHTML(id)}</div>`:`<div class="muted chint">${RHIST[id]?'Touchez un capteur pour voir sa courbe, plusieurs pour les croiser.':'Touchez un capteur pour voir sa courbe (exemple en attendant l’historique), plusieurs pour les croiser.'}</div>`}
    </section>`}).join('');
  const P=R.period,frD2=x=>x.split('-').reverse().slice(0,2).join('/');
  const note=P?`<div class="rnote">${ic('info',18)}<div><b>Valeurs et courbes réelles</b> : un relevé par jour du ${frD2(P.from)} au ${frD2(P.detailedFrom)}, puis un par heure jusqu’au ${frD2(P.to)}. Les courbes vont jusqu’au dernier relevé, le ${lblT(nowOf(id))} ; « relevé le » signale une valeur plus ancienne que la dernière remontée du boîtier.${nv<nb?`
      <label class="rtog"><input type="checkbox" data-rex ${S.rex?'checked':''}> Afficher des valeurs d’exemple pour voir le rendu</label>`:''}</div></div>`
    :nv<nb?`<div class="rnote">${ic('info',18)}<div><b>Liste réelle des capteurs, ${nv} valeur${nv>1?'s':''} sur ${nb}.</b> Les capteurs sans dernière valeur affichent « Pas de valeur » ; les courbes sont des exemples en attendant l’historique.
      <label class="rtog"><input type="checkbox" data-rex ${S.rex?'checked':''}> Afficher des valeurs d’exemple pour voir le rendu</label></div></div>`
    :`<div class="rnote">${ic('info',18)}<div><b>Toutes les valeurs sont réelles</b> (dernière valeur connue de chaque capteur). Les courbes sont des exemples qui finissent sur la vraie valeur, en attendant l’historique.</div></div>`;
  const brief=`<section class="blk cbrief"><div class="row"><h4>En bref</h4>${stChip(bad.some(r=>r.st==='crit')?'crit':bad.length?'warn':'ok')}</div>
    <div class="kfacts"><div><span class="muted">Capteurs installés</span><b>${nb}</b></div><div><span class="muted">Avec une dernière valeur</span><b>${nv} sur ${nb}</b></div><div><span class="muted">À regarder</span><b>${bad.length?bad.length+' capteur'+(bad.length>1?'s':''):'Aucun'}</b></div><div><span class="muted">Source</span><b>${R.serial?'Boîtier '+esc(R.serial):'Export base Seanapps'}</b></div></div>
    ${bad.length?`<div class="zlist cbad">${bad.map(r=>rRow(r,false)).join('')}</div>`:''}
    ${note}
  </section>`;
  const jr=`<section class="blk"><h4>Journal de bord</h4><div class="muted" style="font-size:13.5px;margin-top:10px">Pas d’événement dans l’export. Il se remplira avec l’historique des alertes et des sorties.</div></section>`;
  return `${kFamHead(typeof note==='string'?note:'')}${famHTML}`;
}
function realBoatPage(id){const b=REALS[id];
  return `<div class="top ctophd"><button class="btn btn-ghost btn-icon" data-capback aria-label="Retour à la grille du parc" title="Retour à la grille du parc">${ic('back',18)}</button>
    <div class="h1">${esc(b.name)}</div>${stChip(realBad(id).some(r=>r.st==='crit')?'crit':realBad(id).length?'warn':'ok')}<span class="muted chd" title="${esc(b.owner)}">${esc(b.owner.length>60?b.owner.slice(0,40)+'…':b.owner)}</span>
    <a class="btn btn-out" href="#bateaux" data-go-boat="${id}" style="margin-left:auto">${ic('boat',16)} Voir la fiche bateau</a></div>
  <div class="wrap cwrap">${kBoatHead(id)}${kBoatPlus(id)}${realDetail(id)}</div>`;}
document.addEventListener('change',e=>{if(e.target.matches('[data-rex]')){S.rex=e.target.checked;render();}});

/* Bateaux réels : aussi dans « Mes bateaux », avec une fiche */
function realBad(id){const rows=realRows(id);rows.forEach(r=>rRow(r,false));return rows.filter(r=>r.st==='crit'||r.st==='warn').sort((p,q)=>RANK[p.st]-RANK[q.st]);}
Object.values(REALS).forEach(R=>{if(!S.boats.find(b=>b.id===R.id))S.boats.push({id:R.id,name:R.name,owner:'Propriétaire non fourni',status:'Vendu',brand:'R',hin:'—',order:'—',real:true});});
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
  else if(v)devicesOf(b.id).filter(d=>d.s[0]!=='ok').sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]]).forEach(d=>out.push({lvl:d.s[0],t:d.n,val:d.main(v),sub,txt:d.s[1],ago:(v.since||{})[d.k]||'récemment',k:d.k}));
  const insps=INSP[b.id]||[];insps.filter(x=>x.st==='late'&&!(b.id==='b3'&&S.tasks.find(t=>t.id==='t1').done)).forEach(x=>out.unshift({lvl:'crit',t:'Inspection en retard',val:x.t,sub,txt:`Prévue avant le ${x.due}`,ago:x.due,insp:true}));
  if(b.steps&&b.status==='Mise en service'){const cur=b.steps.findIndex(s=>!s);if(cur>=0)out.push({lvl:'info',t:`Mise en service · étape ${cur+1} sur 5`,val:STEPS[cur].t,sub,txt:STEPS[cur].d,ago:'en cours',step:cur});}
  return out;
}
function notifCard(n,i,bid,full){const rd=S.nread[bid+'|'+i];return `<div class="bnotif l-${n.lvl} ${rd?'read':''}"><div class="bn-h"><b>${esc(n.t)}${n.val?` <span>(${esc(n.val)})</span>`:''}</b><span class="muted">${esc(n.ago)}</span><span class="bn-i">${ic(n.lvl==='info'?'clock':'alert',16)}</span></div>
  <div class="bn-s">${esc(n.sub)}</div><div class="bn-f"><span class="bn-t">${esc(n.txt)}</span><span class="bn-a"><button class="btn btn-ghost btn-sm btn-icon" data-nread1="${bid}|${i}" title="Marquer comme lu" aria-label="Marquer comme lu">${ic('eye',16)}</button><button class="btn btn-ghost btn-sm btn-icon" data-narch title="Archiver" aria-label="Archiver">${ic('clip',16)}</button>${full?`<button class="btn btn-ghost btn-sm btn-icon" data-nedit title="Ajouter une note" aria-label="Ajouter une note">${ic('edit',16)}</button>`:''}</span></div></div>`;}
function boatRowsHTML(){
  const L=boatList(),pages=Math.max(1,Math.ceil(L.length/PER));
  if(S.bpage>=pages)S.bpage=pages-1;
  const shown=L.slice(S.bpage*PER,S.bpage*PER+PER);
  if(!L.length)return `<div class="muted" style="padding:16px 6px">Aucun bateau ne correspond. Effacez la recherche ou choisissez « Tous ».</div>`;
  const rows=shown.map(x=>{const n=boatNotifs(x).filter(z=>z.lvl!=='info').length;
    return `<button class="boat brow3 ${x.id===S.sel&&S.bpan?'on':''}" data-bsel="${x.id}">
      <span class="bc-n">${bMark(x)}<b>${esc(x.name)}</b>${x.model?`<span class="bm">${esc(x.model)}</span>`:''}<span class="bnum">${bNum(x)}</span></span>
      <span class="bc-c">${x.owner&&x.owner!=='—'?esc(x.owner):'-'}</span>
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
  return `<aside class="bpanel" aria-label="Aperçu ${esc(kDe(b.name))}">
    <div class="bp-h">${bMark(b)}<b>${esc(b.name)}${b.model?' – '+esc(b.model):''}</b>${bStat(b)}<button class="btn btn-ghost btn-sm btn-icon" data-bpclose title="Fermer l’aperçu" aria-label="Fermer l’aperçu">${ic('x',16)}</button></div>
    <div class="bp-b">
      <div class="bp-meta"><span>HIN : <b>${esc(b.hin||'—')}</b></span><span>N° de commande : <b>${esc(b.order||'—')}</b></span></div>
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
  const head=`<div class="fhead3"><div class="fh3-t">${bMark(b)}<h2>${esc(b.name)}${b.model?` – ${esc(b.model)}`:''} <span class="bnum">${bNum(b)}</span></h2><button class="btn btn-ghost btn-icon" data-blist title="Fermer la fiche" aria-label="Fermer la fiche" style="margin-left:auto">${ic('x',18)}</button></div>
    <div class="ftabs3" role="tablist"><button role="tab" class="ft3 ${tab==='info'?'on':''}" data-btab="info" aria-selected="${tab==='info'}">Information${unread?`<span class="ft3-n">${unread}</span>`:''}</button><button role="tab" class="ft3 ${tab==='acts'?'on':''}" data-btab="acts" aria-selected="${tab==='acts'}">Activités</button><button role="tab" class="ft3 ${tab==='insight'?'on':''}" data-btab="insight" aria-selected="${tab==='insight'}" ${insOK?'':'disabled title="Pas de boîtier actif : pas de données à afficher"'}>Insight</button></div></div>`;
  if(tab==='acts'){const acts=(v?journal(b).map(e=>[e[0],e[1]]):[]).concat(hist.map(h=>[h[0],h[1]]));
    return head+`<div class="fcols"><div class="fcol" style="grid-column:1/-1">${card('Activités','',acts.length?acts.map(x=>`<div class="act"><span class="b" style="background:var(--blue)"></span><span style="flex:1">${esc(x[1])}</span><span class="muted">${esc(x[0])}</span></div>`).join(''):'<div class="fempty">Aucune activité enregistrée.</div>')}</div></div>`;}
  if(tab==='insight'&&insOK){
    let caps=[];
    if(R){caps=realRows(b.id).filter(r=>r.vals.length).sort((p,q)=>RANK[p.st]-RANK[q.st]).slice(0,6).map(r=>{const x=rVal(r);return {dot:`<svg class="sdot" width="30" height="30" style="width:30px;height:30px" viewBox="-15 -15 30 30" aria-hidden="true">${dotG(rLook(r,x),r.st,12.5)}</svg>`,n:r.n,val:r.val}})}
    else caps=devicesOf(b.id).sort((p,q)=>RANK[p.s[0]]-RANK[q.s[0]]).slice(0,6).map(d=>({dot:sDot(d.k,v,d.s[0],30),n:d.n,val:d.main(v)}));
    const map=v?`<div class="fmap" style="--z:${S.mapz||1}"><svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-label="Position du bateau"><g style="transform:scale(var(--z));transform-origin:200px 110px"><rect width="400" height="220" fill="#eef1e6"/><path d="M-10,150 C60,120 120,160 190,130 C260,100 320,140 410,110 L410,150 C320,180 260,140 190,170 C120,200 60,160 -10,190Z" fill="#a9d3ee"/><path d="M0,60 L400,90 M60,0 L110,220 M250,0 L230,220 M0,200 L400,30" stroke="#f6d48a" stroke-width="5" fill="none"/><path d="M0,100 L400,70 M160,0 L180,220 M320,0 L340,220" stroke="#fff" stroke-width="3" fill="none"/><circle cx="${160+(seedOf(b.id)%80)}" cy="${130+(seedOf(b.id)%30)}" r="7" fill="var(--blue)" stroke="#fff" stroke-width="3"/></g></svg><div class="fmap-z"><button data-mapz="1" aria-label="Zoomer" title="Zoomer">+</button><button data-mapz="-1" aria-label="Dézoomer" title="Dézoomer">−</button></div></div><div class="frow"><span class="muted">Dernière mise à jour : ${esc(v.lastSeen)}</span><button class="btn btn-out btn-sm btn-icon" title="Centrer sur le bateau" aria-label="Centrer sur le bateau" data-mapz="0">${ic('target',18)}</button></div>`:'<div class="fempty">Position non fournie dans l’export de la base.</div>';
    return head+`<div class="fcols"><div class="fcol">${card('Localisation','',map)}</div><div class="fcol">${card('Capteurs principaux',`<a class="btn btn-out btn-sm" href="#capteurs" data-capboat="${b.id}">Voir les capteurs ${ic('chev',14)}</a>`,`<div class="fcaps">${caps.map(c=>`<div class="fcap">${c.dot}<span>${esc(c.n)}</span><b>${esc(c.val)}</b></div>`).join('')}</div>`)}</div></div>`;
  }
  const aboFleet=has&&!R?(loc?['Actif','Le bateau est loué via Fleet.','c-green']:['Disponible','Activez la gestion locative pour en profiter.','c-grey']):['Indisponible',has?'Le bateau doit être en gestion locative pour avoir un abonnement Fleet.':'Ce bateau n’est pas équipé d’un boîtier Seanapps.','c-red'];
  const aboIns=['Indisponible',has?'Le propriétaire n’a pas donné son accord pour partager ses données.':'Ce bateau n’est pas équipé d’un boîtier Seanapps.','c-red'];
  const chipX=a=>`<span class="chip ${a[2]}">${a[2]==='c-red'?ic('x',12,2):''} ${a[0]}</span>`;
  const mes=b.steps&&b.status==='Mise en service'&&cur>=0?card(`Mise en service <span class="muted" style="font-weight:400;font-size:13px">étape ${cur+1} sur 5</span>`,'',`<div class="ti-d"><b>${STEPS[cur].t}</b> · ${STEPS[cur].d}</div><div class="ti-prog"><div class="prog"><i style="width:${n*20}%"></i></div><span class="muted">${n} / 5</span></div>
      ${S.fsec.steps?`<div class="tsteps">${STEPS.map((x,i)=>`<div class="step ${steps[i]?'ok':i===cur?'cur':''}"><span class="n">${steps[i]?ic('check',14,3):i+1}</span><div class="sb"><b>${x.t}</b></div></div>`).join('')}</div>`:''}
      <div class="ti-a"><button class="btn btn-ghost btn-sm" data-fsec="steps">${S.fsec.steps?'Masquer les étapes':'Voir les 5 étapes'}</button>${STEPS[cur].btn&&cur!==4?`<button class="btn btn-out btn-sm" data-step="${cur}">${STEPS[cur].btn}</button>`:cur===4?`<button class="btn btn-pri btn-sm" id="mes">Préparer la mise en service</button>`:''}</div>`):'';
  const left=card('Informations du bateau','',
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
    <a class="btn btn-out" href="#bateaux" data-go-boat="${b.id}" style="margin-left:auto">${ic('boat',16)} Voir la fiche bateau</a></div>
  <div class="wrap cwrap">${kBoatHead(b.id)}${kBoatPlus(b.id)}${capDetail(b)}</div>`;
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
  {const its=kItems().filter(i=>i.id===b.id&&!(i.take&&i.take.done)&&!i.snz),it=its.find(i=>i.kind==='now')||its[0];if(it&&!I.dk&&!I.sec&&!I.wantMsg)out.push(kSearchAct(it));}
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
  {const bt=intent(qRaw).bt,A=kSearchItems(q).filter(i=>!bt||i.id!==bt.id);if(A.length)G.push({t:'À traiter',items:A.map(kSearchAct)});}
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
    box.innerHTML=`<div class="gsec"><div class="gt">${n} bateau${n>1?'x':''} dans la liste pour « ${esc(q)} »</div>${top.map((b,i)=>`<button class="gitem ${i===GS.sel?'on':''}" data-gi="${i}"><span class="gi">${ic('boat',18)}</span><span class="gx"><span class="gh">Ouvrir la fiche ${/^[aeiouéèêëàâäîïôöûüh]/i.test(b.name)?'d’':'de '}${hl(b.name,norm(q))}</span><span class="gs">${hl(b.owner,norm(q))} · ${esc(b.status)}</span></span></button>`).join('')}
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
    return `${hello}\n\nEn suivant les données ${kDe(b.name)} dans l’app Seanapps, j’ai remarqué que votre bateau ${P.why}.\n\n${P.gain}\n\nJe vous propose le ${P.n}, à ${P.pr}. Il se connecte sans fil au boîtier Seanapps déjà installé à bord.\nVoir le produit : ${prodLink(p.k)}\n\nNous pouvons l’installer lors de votre prochain passage. Souhaitez-vous que je vous réserve un créneau ?${sig}`;}
  const o=p.opp;
  return `${hello}\n\nEn suivant les données ${kDe(b.name)} dans l’app Seanapps, j’ai remarqué un point à surveiller : ${o.sig.charAt(0).toLowerCase()+o.sig.slice(1)}.\n\nPour éviter une panne ou une mauvaise surprise, je vous propose : ${o.p.charAt(0).toLowerCase()+o.p.slice(1)} (${o.pr.toLowerCase()}).\n\nJe peux vous envoyer un devis détaillé et vous proposer un rendez-vous à l’atelier. Qu’en dites-vous ?${sig}`;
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
      <div class="sreasons">${r.reasons.map(x=>`<span class="sreason">${ic(/Boîtier|App|moteur/.test(x)?'wifi':/livraison|commande/.test(x)?'alert':'clock',14)}${esc(x)}</span>`).join('')}</div>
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
    {go:{hash:'dashboard'},sel:['.roles'],only:'directeur',title:'Voyez le parc comme chaque métier',text:'Vous êtes directeur : vous pouvez afficher la vue du commercial, du technicien ou de l’atelier. Tapez sur un métier pour essayer.',click:true},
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
  <button class="vitem gitem2" data-gstart="nouveautes"><span class="vv">${ic('star',18)}</span><span class="vt"><b>Ce qui est nouveau</b><span class="muted">${esc(TOURS.nouveautes.intro)}</span></span></button>`;}
document.addEventListener('click',e=>{
  if(e.target.closest('[data-guide]')){e.preventDefault();showGuideCard();document.getElementById('side').classList.remove('open');return;}
  const g=e.target.closest('[data-gstart]');if(g){startTour(g.dataset.gstart);return;}
});
function tourBoot(){
  if(new URLSearchParams(location.search).has('noguide'))return;
  setTimeout(()=>{if(!tKey('sp-tour-done'))startTour('bienvenue');else if(tKey('sp-news-seen')!==TOURS.nouveautes.ver)showNewsCard();},700);
}


/* ======================= Double vue : arborescence Seanapps Pro avant / après, reliée à l'app ======================= */
/* Deux lignes de versions : celle de Laurine (racine du site) et celle de Kix (dossier kix/).
   Chaque copie de app.js indique sa ligne (TRACK) et sa version (APP_VERSION). */
const TRACK='kix';
const APP_VERSION='v11';
const VERSIONS_FALLBACK=[
  {v:'v11',date:'2026-11-18',t:'Agir sans quitter la liste : écrire au client dans une petite fenêtre préremplie (Ctrl + Entrée), ajouter un contact sur place en trois champs, les actions reportées qui reviennent toutes seules, 1 2 3 pour les onglets, « ⋯ » dans l’aperçu et « Copier le résumé » à envoyer par SMS à un collègue ; « du site des Sables » partout'},
  {v:'v10',date:'2026-11-17',t:'Survol et actions rapides : l’aperçu d’un bateau au survol de son nom (client, numéro, action), la liste derrière chaque chiffre, Annuler partout et les numéros copiés en un clic ; la liste au clavier, Plus tard, Confier à et plusieurs lignes à la fois ; graphiques, carte et recherche qui mènent à l’action ; appui long et fenêtres en bas de l’écran sur téléphone'},
  {v:'v9',date:'2026-11-17',t:'Dix tours d’autocritique : contrastes tous conformes (clair et sombre), navigation au clavier (onglets aux flèches, fenêtre des contacts), typographie française et élisions, sources derrière un ⓘ, mêmes chiffres partout (menu, compteur, onglet), mobile 320 px sans débordement, états vides et « Fait aujourd’hui » avec Rouvrir, suggestions ignorées réaffichables, rendus 2 à 3 fois plus rapides'},
  {v:'v8',date:'2026-11-17',t:'Ports et contacts : le nombre de bateaux à chaque port et les ports sans contact signalés ; la carte passe en fond sombre en mode sombre'},
  {v:'v7',date:'2026-11-17',t:'La carte du parc avec la liste des bateaux à côté, la météo propre à chaque site, la page bateau en deux colonnes sans trou, l’en-tête du bateau allégé'},
  {v:'v6',date:'2026-11-17',t:'Finitions de l’interface : la liste à traiter devient une liste de travail sobre (une ligne par action, l’action conseillée à droite), en-têtes de tuiles avec icône et source, nombre de bateaux par zone de batterie, révisions dépliables, parc en lignes plus net'},
  {v:'v5',date:'2026-11-17',t:'Graphiques redessinés : dessinés à la taille de l’écran, couleurs validées (clair et sombre), infobulles au survol ; page bateau réorganisée (l’essentiel avec la silhouette, journal de bord avec les sorties, puis tous les capteurs) ; le parc sans titre en double'},
  {v:'v4',date:'2026-11-17',t:'Capteurs en trois onglets : vue d’ensemble en courbes (sorties de la saison, révisions, batteries, météo, humidité, santé du parc, boîtiers), liste à traiter à part avec « Pourquoi ? », le parc avec la suggestion de l’assistant sous chaque bateau ; compteur « À traiter » en haut de toutes les pages ; page bateau avec silhouette, courbes hors de l’habitude, dernières sorties et bilan de saison'},
  {v:'v3',date:'2026-11-17',t:'Capteurs en tableau de bord : l’assistant prépare la journée (urgences, tournée par site, questions), à faire maintenant avec la cause probable, où sont le bateau et le client, qui appeler ; à anticiper ; le parc en carte, cartes ou lignes ; ports et contacts sur place'},
  {v:'v2',date:'2026-11-17',t:'Capteurs plus lisibles : tout le parc trié par alerte (bateaux DR compris), cartes réduites au nom et aux pastilles ou vue en lignes, carte ou ligne cliquable vers les capteurs et icône bateau vers la fiche, bateaux aux données réelles nommés « DR … », suggestions de l’assistant IA d’après les courbes'},
  {v:'v1',date:'2026-11-17',t:'Point de départ de la version de Kix : copie de la v25 de Laurine (avec le capteur en panne à la place d’« Alerte »), choix Laurine / Kix en haut'}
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
/* Dossier de la ligne affichée, vu depuis la page : '' pour sa dernière version, '../../' depuis versions/vN/ */
function verBase(){const p=location.pathname;const i=p.indexOf('/versions/v');return i>=0?'../../':''}
const TRACKS=[{id:'laurine',n:'Laurine',dir:''},{id:'kix',n:'Kix',dir:'kix/'}];
function trackOf(id){return TRACKS.find(t=>t.id===id)||TRACKS[0]}
function siteBase(){return verBase()+(trackOf(TRACK).dir?'../':'')}
const TRACK_LATEST={[TRACK]:VERSIONS_FALLBACK[0].v};
let VERS=VERSIONS_FALLBACK,verOpen=false;
TRACKS.forEach(t=>fetch(siteBase()+t.dir+'versions.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(Array.isArray(j)&&j.length){TRACK_LATEST[t.id]=j[0].v;if(t.id===TRACK)VERS=j;renderTop();}}).catch(()=>{}));
function renderTop(){
  const el=document.getElementById('topbar');if(!el)return;const b=verBase();
  const tn=trackOf(TRACK).n;
  const tSeg=`<div class="seg" role="group" aria-label="Version de Laurine ou de Kix">${TRACKS.map(t=>{const on=t.id===TRACK,v=on?APP_VERSION:TRACK_LATEST[t.id];
    return `<button data-track="${t.id}" aria-pressed="${on}" title="${on?`Version de ${t.n} affichée`:`Ouvrir la version de ${t.n} sur le même écran`}">${t.n}${v?` <span class="tb-tv">${v}</span>`:''}</button>`}).join('')}</div>`;
  const vMenu=verOpen?`<div class="vmenu" role="menu"><div class="muted" style="font-size:12px;padding:4px 8px 8px">Versions de ${tn}. Chaque version publiée reste disponible.</div>${VERS.map(v=>{const cur=v.v===APP_VERSION;const href=v.v===VERS[0].v?b+'index.html':b+'versions/'+v.v+'/index.html';
    return `<a class="vitem ${cur?'on':''}" href="${href}" role="menuitem"><span class="vv">${v.v}</span><span class="vt"><b>${esc(v.t)}</b><span class="muted">${v.date.split('-').reverse().join('/')}${v.v===VERS[0].v?' · la plus récente':''}</span></span>${cur?`<span class="chip c-new">Affichée</span>`:''}</a>`}).join('')}</div>`:'';
  el.innerHTML=`<div class="tb-ver">${tSeg}<div class="vwrap"><button class="btn btn-out btn-sm btn-icon" data-vers aria-expanded="${verOpen}" title="Versions de ${tn}" aria-label="Versions de ${tn}">${ic('hist',16)}</button>${vMenu}</div></div>
    <div class="tb-l"><b>Prototype</b><span class="muted">hors application · données d’exemple${typeof BUILD!=='undefined'?` · mis à jour le ${BUILD}`:''}</span></div>
    <label class="tb-user"><span class="muted">Connecté en tant que</span><select id="tbuser" aria-label="Profil connecté">${ROLES.map(r=>`<option value="${r.id}" ${S.user===r.id?'selected':''}>${PEOPLE[r.id].n} · ${r.l}</option>`).join('')}</select></label>
    <div class="seg" role="group" aria-label="Affichage">${[['app','App'],['both','Les deux'],['tree','Arborescence']].map(([k,l])=>`<button data-lay="${k}" aria-pressed="${S.layout===k}">${l}</button>`).join('')}</div>
    <button class="btn btn-ghost btn-sm" data-fblist title="Avis laissés avec le bouton « Donner un avis »">${ic('msg',16)} Avis${typeof fbStore==='function'&&fbStore().length?` <span class="scount">${fbStore().length}</span>`:''}</button>`;
}
document.addEventListener('click',e=>{
  const ly=e.target.closest('[data-lay]');if(ly){setLayout(ly.dataset.lay);return;}
  const tk=e.target.closest('[data-track]');if(tk){const t=trackOf(tk.dataset.track);if(t.id!==TRACK||verBase())location.href=siteBase()+t.dir+'index.html'+location.hash;return;}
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
        <div class="mh-own">${ic('user',18)}<span>${esc(c.name||'-')}</span><button class="btn btn-pri btn-icon" title="Envoyer un e-mail au client" aria-label="Envoyer un e-mail au client">${ic('mail',18)}</button><button class="btn btn-pri btn-icon" title="Appeler le client" aria-label="Appeler le client">${ic('phone',18)}</button></div>
      </div>
      ${c.unread?`<div class="mwait">${ic('clock',16)}<span>Reçu il y a ${esc(c.wait)} : au-delà de votre moyenne (2 h 10). Une réponse rapide rassure le propriétaire.</span></div>`:''}
      <div class="bubbles" id="bubbles">${c.msgs.length?c.msgs.map(m=>`<div class="bub ${m.me?'me':''}">${linkify(m.t)}<small>${m.h}${m.me&&m.rt?` · répondu en ${m.rt}`:''}</small></div>`).join(''):'<div class="mempty">(Aucun message)</div>'}</div>
      <form class="composer mcomp" id="compose">
        <button type="button" class="btn btn-ghost btn-icon mplus" data-mattach title="Joindre un fichier" aria-label="Joindre un fichier">${ic('clip',18)}</button>
        <label for="reply" class="muted" style="position:absolute;left:-9999px">Votre message</label>
        <textarea id="reply" rows="1" placeholder="Tapez votre message">${c.unread&&c.id==='c1'?'Bonjour Jean, c’est souvent la batterie de service quand le bateau reste au port. Je regarde les données du boîtier et je vous rappelle avant midi.':''}</textarea>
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
  return {page:'#'+r,where,role:roleOf(S.role).l,user:PEOPLE[S.user]?PEOPLE[S.user].n:S.user,version:trackOf(TRACK).n+' '+APP_VERSION};}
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
function toast(t){const kt=document.getElementById('ktoast');if(kt)kt.classList.remove('show');const el=document.getElementById('toast');el.innerHTML=ic('check',18,2.4)+t;el.classList.add('show');clearTimeout(toast._t);toast._t=setTimeout(()=>el.classList.remove('show'),2600);}
function render(){
  const r=route();
  const views={dashboard:vDashboard,capteurs:vCapteurs,bateaux:vBateaux,messages:vMessages,concession:vConcession,bilan:vBilan,stock:vStock,
    clients:()=>vEmpty('Clients'),fleet:()=>vEmpty('Fleet'),notifications:()=>vEmpty('Notifications'),historique:()=>vEmpty('Historique'),partage:()=>vEmpty('Stock partagé'),services:()=>vEmpty('Services'),parametres:()=>vEmpty('Paramètres')};
  const bl=document.getElementById('blist'),bs=bl?bl.scrollTop:0;
  for(const k in CH)delete CH[k];
  hideTip();
  document.getElementById('view').innerHTML=(views[r]||vDashboard)();
  renderNav();bindCharts();if(typeof syncSearchBar==='function')syncSearchBar();if(typeof renderTree==='function')renderTree();if(document.getElementById('explorer')&&typeof renderExplorer==='function')renderExplorer();if(typeof kMapInit==='function')kMapInit();if(typeof kTopTodo==='function')kTopTodo();if(typeof kDrawCharts==='function')kDrawCharts();if(typeof kTypo==='function')kTypo(document.getElementById('view'));if(typeof kPopAfterRender==='function')kPopAfterRender();if(typeof KAFTER!=='undefined')KAFTER.forEach(f=>f());
  const nb=document.getElementById('blist');if(nb&&bs)nb.scrollTop=bs;
  document.getElementById('side').classList.remove('open');
}
function doneTask(id,msg){const t=S.tasks.find(x=>x.id===id);if(t&&!t.done){t.done=true;if(id==='t4'){S.boats.find(b=>b.id==='b1').steps[3]=true;}if(id==='t3'){S.convs[0].unread=false;}if(msg)toast(msg);}}
function checkAllDone(){if(S.tasks.every(t=>t.done))toast('Tout est traité pour aujourd’hui');}
function updateList(){const r=listRows();const b=document.getElementById('lbody');if(b)b.innerHTML=r.html;const c=document.getElementById('lcount');if(c)c.textContent=r.n;}

document.addEventListener('click',e=>{
  if(e.target.closest('.nav a[href="#capteurs"]')){S.capBoat=null;if(route()==='capteurs'){render();return;}}
  const cbt=e.target.closest('[data-capboat]');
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
  c.msgs.push({me:true,t:v,h:'À l’instant',rt:c.unread?c.wait:null});c.last='Vous : '+v;c.ago='à l’instant';c.date='à l’instant';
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
document.body.dataset.layout=S.layout;renderTop();render();fbBtn();tourBoot();

