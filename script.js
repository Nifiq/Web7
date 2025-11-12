/*global $, jQuery*/

$(document).ready(function () {
    const $gallery = $(".gallery");

    $gallery.slick({
        arrows: false,            // стрелки убираем у Slick — используем свои
        centerMode: true,         // центрирование
        centerPadding: "0",
        dots: true,               // точки под слайдером
        infinite: true,           // бесконечная прокрутка
        responsive: [             // адаптивность
            {
                breakpoint: 768,
                settings: {
                    centerMode: false,
                    variableWidth: false,
                    adaptiveHeight: false,
                    slidesToShow: 1,
                    centerPadding: "0",
                }
            }
        ],
        slidesToScroll: 1,        // сколько пролистывать
        slidesToShow: 3           // сколько видно
    });

    // Кастомные стрелки
    $(".arrow.left").on("click", function () {
        $gallery.slick("slickPrev");
    });

    $(".arrow.right").on("click", function () {
        $gallery.slick("slickNext");
    });
});