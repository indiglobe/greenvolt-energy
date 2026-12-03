import { cn } from "@/lib/utils/cn";
import type { ComponentProps } from "react";

/**
 * The logo's width and height can be customized by changing the
 * `--logo-size` CSS variable in the className.
 *
 * The height is set to `--logo-size`, while the width is automatically
 * calculated as 4 times the height to preserve the logo's aspect ratio.
 *
 * @example
 * // Default size
 * <LogoIcon />
 *
 * @example
 * // Customize size by changing --logo-size
 * <LogoIcon className="[--logo-size:--spacing(20)]" />
 */

export function LogoIcon({
  fill,
  outline,
  className,
  ...props
}: ComponentProps<"svg"> & { fill?: true | "none"; outline?: boolean }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(
        `[--logo-size:--spacing(16)]`,
        `h-[calc(var(--logo-size))] w-[calc(var(--logo-size))]`,
        className,
      )}
      {...props}
    >
      <path
        d="M93.0778 44.6933C93.0778 44.6933 94.0181 51.1151 93.8228 55.2393C93.6401 59.0958 93.3242 61.2886 92.272 65.0033C91.177 68.8689 88.2716 74.4817 88.2716 74.4817C88.2627 74.5052 85.9738 80.5767 75.6551 86.387C69.2782 89.9777 59.174 90.2364 59.1573 90.2368C59.1573 90.2368 61.8504 87.5918 64.3811 83.9596C68.1998 78.4791 75.1767 69.9298 75.1767 69.9298L82.3039 61.7653C82.3039 61.7653 78.4363 65.6129 75.9745 68.0947C72.2476 71.8519 70.0402 73.8491 66.4905 77.7741C63.5005 81.0803 61.3577 83.5992 59.1235 86.4933C57.1041 89.1092 55.6484 90.5506 52.6533 91.9473C50.9579 92.7379 48.7799 92.9725 46.6538 92.9408C49.526 93.6348 52.533 94.0038 55.6298 94.0038C55.7491 94.0038 55.8682 94.0025 55.9871 94.0014C56.1244 94.0027 56.2619 94.0038 56.3996 94.0038C65.4969 94.0038 73.8195 91.1857 80.2253 86.5215C73.3703 94.7378 62.8315 100 51.0119 100C30.3528 100 13.6053 83.9253 13.6053 64.0961C13.6053 59.9 14.3553 55.8721 15.7336 52.1291L19.833 51.3526C19.2831 53.7734 18.993 56.2872 18.993 58.8661C18.993 62.0881 19.4456 65.2087 20.2924 68.173C22.426 78.7413 30.8288 87.4888 42.1318 91.5537C43.6914 91.4126 45.5103 91.2477 46.9377 91.1166C49.4042 90.89 50.4027 90.751 52.4437 89.7991C54.1404 89.0078 56.2716 86.9165 56.2787 86.9095C56.2772 86.8999 55.0221 79.2538 57.0542 73.0899C58.726 68.0189 60.3823 65.2113 64.0828 61.3623C68.543 56.7231 74.0746 54.538 78.2858 53.0057C82.7559 51.3791 85.569 50.8023 89.4712 48.1825C91.0956 47.0918 93.0716 44.7009 93.0778 44.6933Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M46.4605 61.7578L58.3662 62.2326C58.5494 62.2399 58.7041 62.3253 58.8078 62.4508C58.8049 62.4555 58.802 62.4602 58.799 62.4648C57.1065 65.0773 56.1835 66.7152 54.9441 69.4416C53.9354 71.6603 52.9507 74.8302 52.6064 75.9769C52.482 76.1425 52.2795 76.236 52.0679 76.2168L40.1255 75.1359C39.5571 75.0844 39.22 74.4756 39.478 73.9665L45.3319 62.4205C45.5462 61.9979 45.9871 61.7389 46.4605 61.7578Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M43.4686 61.5007C43.9158 61.5131 44.1956 61.9895 43.9888 62.3862L37.7792 74.2958C37.59 74.6586 37.2004 74.8713 36.7929 74.8345L26.5634 73.9087C26.1363 73.87 25.8835 73.4119 26.0786 73.0299L31.9531 61.5267C32.0594 61.3186 32.2759 61.1902 32.5094 61.1966L43.4686 61.5007Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M66.3243 46.4795C66.6265 46.4725 66.8289 46.7881 66.6965 47.0599L60.3304 60.1372C60.1901 60.4255 59.8924 60.6033 59.5721 60.5905L47.7806 60.1203C47.1927 60.0968 46.8262 59.4728 47.0922 58.9481L53.0979 47.1033C53.1989 46.9043 53.4011 46.7768 53.6242 46.7717L66.3243 46.4795Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M51.4405 46.822C51.5933 46.8184 51.6944 46.9792 51.625 47.1153L45.5807 58.9745C45.2586 59.6065 44.598 59.9934 43.8892 59.9651L33.2882 59.5424C33.141 59.5364 33.0495 59.38 33.1165 59.2488L39.1014 47.5296C39.2364 47.2653 39.5055 47.0964 39.8022 47.0895L51.4405 46.822Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M83.6096 46.082C84.1988 46.0685 84.6034 46.6701 84.3689 47.2108L84.3147 47.3356L83.9126 47.5343C83.9126 47.5343 79.5008 49.5753 74.3141 51.1323C69.8965 52.4585 67.5066 53.7366 63.9842 56.6552C63.7545 56.8455 63.5388 57.025 63.3341 57.1976L67.8545 47.8707C68.2837 46.9851 69.1723 46.414 70.1561 46.3913L83.6096 46.082Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M58.3613 31.8674C58.8333 31.83 59.1636 32.3243 58.9486 32.7462L52.8688 44.6751C52.734 44.9397 52.4646 45.109 52.1677 45.1158L40.8703 45.3759C40.5646 45.3829 40.3623 45.0608 40.5014 44.7885L46.0606 33.903C46.4116 33.2159 47.0941 32.76 47.8632 32.6991L58.3613 31.8674Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M74.0195 30.6266C74.3309 30.6019 74.5512 30.925 74.4145 31.2059L67.9799 44.4239C67.8807 44.6278 67.6758 44.759 67.4491 44.7643L55.1402 45.0476C54.6825 45.0581 54.3792 44.5766 54.5862 44.1682L60.721 32.0681C60.8483 31.8172 61.0971 31.6507 61.3776 31.6284L74.0195 30.6266Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M91.1838 29.2669C91.6392 29.2308 91.9691 29.6927 91.7873 30.1118L85.9201 43.6355C85.732 44.0689 85.309 44.3535 84.8366 44.3644L70.3728 44.697C69.9199 44.7074 69.6162 44.235 69.8138 43.8273L76.0971 30.8624C76.2221 30.6046 76.4744 30.4322 76.76 30.4095L91.1838 29.2669Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M47.7155 16.7137C49.6629 16.7137 51.5555 16.9481 53.3667 17.39C53.4309 17.4057 53.495 17.4216 53.5589 17.4377C53.7458 17.485 53.9318 17.5345 54.1169 17.5862C54.3021 17.6379 54.4863 17.6919 54.6696 17.7479C54.7307 17.7666 54.7917 17.7855 54.8526 17.8047C54.9593 17.8382 55.0656 17.8726 55.1716 17.9076C55.2471 17.9326 55.3226 17.9576 55.3978 17.9833C55.5182 18.0245 55.6382 18.0667 55.7578 18.1097C56.1943 18.2667 56.6248 18.4364 57.0491 18.6178C57.1479 18.6601 57.2465 18.7028 57.3447 18.7464C57.7458 18.9244 58.141 19.1134 58.5301 19.3127C59.9881 20.0595 61.3589 20.9526 62.623 21.9727C62.72 22.051 62.8164 22.1301 62.9122 22.2099C63.7743 22.9282 64.5847 23.7063 65.337 24.5379C65.4206 24.6303 65.5035 24.7234 65.5857 24.8171C65.9964 25.2857 66.389 25.7706 66.7624 26.2707C66.8371 26.3707 66.9111 26.4713 66.9842 26.5725C67.3499 27.0787 67.6961 27.5998 68.0217 28.1347L46.2129 29.8817C45.4456 29.9432 44.7648 30.3975 44.4137 31.0825L30.9685 57.3171H30.9679C30.8256 57.1756 30.6851 57.0323 30.5463 56.8872C29.8941 56.2054 29.2822 55.4848 28.7142 54.7292C27.8821 53.6222 27.1447 52.4401 26.5136 51.1951C26.2985 50.7708 26.0958 50.3393 25.9059 49.9008C25.6732 49.3635 25.4597 48.8158 25.2665 48.2588C25.2079 48.09 25.1511 47.9204 25.0963 47.7499C24.3583 45.4556 23.9596 43.0092 23.9596 40.4697C23.9596 31.1422 29.3353 23.0702 37.1575 19.1829C37.4154 19.0548 37.676 18.9312 37.9391 18.8122C39.9561 17.9003 42.1232 17.2619 44.3932 16.9442C44.5906 16.9166 44.7887 16.8914 44.9877 16.8687C45.3855 16.8232 45.7863 16.7874 46.1898 16.7618C46.3916 16.749 46.5941 16.7388 46.7973 16.7311C47.1019 16.7195 47.4081 16.7137 47.7155 16.7137Z"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M21.613 44.2798C21.826 45.8377 22.1731 47.3528 22.6425 48.8132L8.57126 51.6312L21.613 44.2798Z"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M21.6594 36.6455C21.4657 37.9438 21.365 39.2725 21.365 40.6246C21.365 40.9295 21.3704 41.2332 21.3806 41.5356L6.15234 39.0877L21.6594 36.6455Z"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M23.9302 29.1829C23.2798 30.5546 22.7428 31.9904 22.3311 33.4783L9.52261 26.6295L23.9302 29.1829Z"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M71.9181 28.4615C71.2502 27.1564 70.4779 25.9137 69.6127 24.7438L83.413 21.9422L71.9181 28.4615Z"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M28.3218 22.6352C27.2929 23.7658 26.3599 24.9852 25.535 26.2801L15.406 15.7937L28.3218 22.6352Z"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M69.033 23.9884C68.0247 22.7214 66.9039 21.5481 65.6854 20.4835L78.4421 11.7911L69.033 23.9884Z"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M34.4924 17.6057C33.2111 18.3649 31.9987 19.2281 30.8667 20.1836L24.6505 7.45312L34.4924 17.6057Z"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M63.6705 18.8864C62.389 17.9669 61.023 17.158 59.5861 16.4736L69.1184 4.79346L63.6705 18.8864Z"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M41.5852 14.688C40.1028 15.0593 38.6694 15.5543 37.2967 16.1614L34.9092 1.91671L41.5852 14.688Z"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M56.738 15.3136C55.3225 14.8308 53.8535 14.4635 52.3424 14.2226L58.174 1.0113L56.738 15.3136Z"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M49.2081 13.9105C48.8412 13.8956 48.4724 13.8878 48.1018 13.8878C46.9677 13.8878 45.8502 13.9586 44.7532 14.0957L46.5601 0L49.2081 13.9105Z"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
    </svg>
  );
}

/**
 * The logo's width and height can be customized by changing the
 * `--logo-size` CSS variable in the className.
 *
 * The height is set to `--logo-size`, while the width is automatically
 * calculated as 4 times the height to preserve the logo's aspect ratio.
 *
 * @example
 * // Default size
 * <LogoText />
 *
 * @example
 * // Customize size by changing --logo-size
 * <LogoText className="[--logo-size:--spacing(20)]" />
 */

export function LogoText({
  fill,
  outline,
  className,
  ...props
}: ComponentProps<"svg"> & { fill?: true | "none"; outline?: boolean }) {
  return (
    <svg
      viewBox="0 0 400 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(
        `[--logo-size:--spacing(16)]`,
        `h-[calc(var(--logo-size))] w-[calc(var(--logo-size)*4)]`,
        className,
      )}
      {...props}
    >
      <path
        d="M13.0773 14.752C17.778 14.752 20.9408 16.1114 22.7263 18.3333C24.5257 20.5553 24.5943 20.6282 24.5943 20.6282L19.3438 24.8885C17.5984 22.1763 16.2608 21.2369 14.1663 21.2126C12.2832 21.2126 10.8255 21.7683 9.79332 22.8793C8.77507 23.9903 7.30972 25.2708 7.30972 29.7435C7.30972 33.6103 8.29319 35.7867 9.31147 37.0709C10.3437 38.3405 11.8222 38.9755 13.7472 38.9755C15.5327 38.9755 16.8594 38.5369 17.6545 37.8155C18.4496 37.0941 18.2594 36.3077 18.3709 34.4465L18.3918 34.1342H14.0755C13.5546 34.1342 13.1324 33.712 13.1324 33.1912V28.8016C13.1324 28.2778 13.5593 27.8544 14.0831 27.8586L25.4994 27.9512L25.4472 43.4541L21.3519 44.9305L20.3894 42.2879C19.1118 44.318 15.4717 45.5255 12.813 45.3894C8.09828 45.3894 4.47774 43.1324 2.67832 40.593C0.892854 38.0536 1.47243e-07 34.3672 0 29.5338C0 24.6137 1.47663 21.9401 3.3179 19.4728C5.17313 17.0056 8.05567 14.752 13.0773 14.752Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M40.8859 14.9071C43.6642 14.9071 47.0875 17.0513 48.0136 18.8826C48.9521 20.7139 49.3931 21.5401 49.3931 24.1281C49.3931 26.6707 49.2764 28.1972 47.9115 30.5526C46.8813 31.8051 45.8443 32.8259 44.3909 33.2143L50.4977 45.056C50.5786 45.2129 50.4647 45.3998 50.2882 45.3998H42.6593L37.6459 34.6225L35.4139 34.5523V44.4568C35.4139 44.9776 34.9917 45.3998 34.4709 45.3998H28.9809C28.4601 45.3998 28.0379 44.9776 28.0379 44.4568V15.2292C28.0379 14.9666 28.2525 14.7545 28.5151 14.7577L40.8859 14.9071ZM35.4625 28.1094L39.6802 28.1266C41.2293 28.1266 41.916 26.0028 41.9161 24.7664C41.9161 23.5299 40.8932 21.4844 39.4084 21.351L35.4625 21.3381V28.1094Z"
        fillRule="evenodd"
        clipRule="evenodd"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M88.8048 20.3316C88.8048 20.8524 88.3826 21.2746 87.8617 21.2746H78.3035V26.5819H86.4068C86.9276 26.5819 87.3498 27.0041 87.3498 27.525V32.0739C87.3498 32.5948 86.9276 33.017 86.4068 33.017H78.2951V38.7872H87.8617C88.3826 38.7872 88.8048 39.2094 88.8048 39.7302V44.4568C88.8048 44.9776 88.3826 45.3998 87.8617 45.3998H71.8473C71.3265 45.3998 70.9043 44.9776 70.9043 44.4568V15.695C70.9043 15.1742 71.3265 14.752 71.8473 14.752H87.8617C88.3826 14.752 88.8048 15.1742 88.8048 15.695V20.3316Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M68.975 20.3316C68.975 20.8524 68.5528 21.2746 68.032 21.2746H58.4737V26.5819H66.5771C67.0979 26.5819 67.5201 27.0041 67.5201 27.525V32.0739C67.5201 32.5948 67.0979 33.017 66.5771 33.017H58.4653V38.7872H68.032C68.5528 38.7872 68.975 39.2094 68.975 39.7302V44.4568C68.975 44.9776 68.5528 45.3998 68.032 45.3998H52.0176C51.4968 45.3998 51.0746 44.9776 51.0746 44.4568V15.695C51.0746 15.1742 51.4968 14.752 52.0176 14.752H68.032C68.5528 14.752 68.975 15.1742 68.975 15.695V20.3316Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M109.471 38.6321L105.795 39.4562L105.842 15.7099C105.843 15.1908 106.264 14.7702 106.783 14.7687L111.818 14.7546C112.34 14.7531 112.764 15.1758 112.764 15.6976V44.3552C112.764 44.8755 112.342 45.2975 111.822 45.2982L106.754 45.3053C106.403 45.3057 106.081 45.1114 105.918 44.8008L93.8559 21.8412L97.6277 20.3078V44.4568C97.6277 44.9776 97.2055 45.3998 96.6847 45.3998H91.6772C91.1564 45.3998 90.7342 44.9776 90.7342 44.4568V15.7879C90.7342 15.271 91.1503 14.8504 91.6672 14.845L96.823 14.7902C97.1822 14.7864 97.5124 14.987 97.6745 15.3076L109.471 38.6321Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M133.592 40.0399L131.492 40.0404L137.164 15.1193C137.213 14.9047 137.404 14.7524 137.624 14.7524L144.331 14.752C144.641 14.752 144.867 15.0467 144.786 15.3463L136.681 45.3828L128.504 45.3998L120.161 15.3496C120.078 15.0492 120.304 14.752 120.616 14.752H127.624C127.845 14.752 128.037 14.9057 128.085 15.1217L133.592 40.0399Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M156.464 14.752C161.193 14.752 164.046 16.3696 165.93 18.9589C167.814 21.5482 169.209 25.0423 169.209 30.087C169.209 35.1318 167.889 38.5951 166.006 41.1844C164.122 43.7589 161.193 45.3998 156.464 45.3998C151.761 45.3998 148.77 43.8661 146.873 41.2917C144.99 38.7023 143.738 35.1317 143.738 30.087C143.738 25.0274 145.137 21.6598 147.02 19.0854C148.904 16.4961 151.748 14.752 156.464 14.752ZM156.464 21.4359C154.659 21.4359 154.253 21.7674 153.147 22.9133C152.053 24.0442 151.2 25.578 151.2 30.087C151.2 34.5216 151.964 36.2812 153.058 37.4568C154.164 38.6175 154.659 39.0815 156.464 39.0815C158.282 39.0815 159.002 38.5207 160.108 37.3599C161.026 36.0701 161.583 34.534 161.583 30.0994C161.583 25.5905 160.972 24.1293 159.865 22.9983C158.758 21.8525 158.282 21.436 156.464 21.4359Z"
        fillRule="evenodd"
        clipRule="evenodd"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M178.792 38.83H187.746C188.267 38.83 188.689 39.2522 188.689 39.773V44.4568C188.689 44.9776 188.267 45.3998 187.746 45.3998H172.344C171.823 45.3998 171.401 44.9776 171.401 44.4568V15.695C171.401 15.1742 171.823 14.752 172.344 14.752H177.849C178.37 14.752 178.792 15.1742 178.792 15.695V38.83Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M207.534 20.4631C207.534 20.984 207.112 21.4062 206.591 21.4062H200.606V44.6926C200.606 45.0832 200.29 45.3998 199.899 45.3998H194.036C193.645 45.3998 193.329 45.0832 193.329 44.6926V21.4146H187.185C186.664 21.4146 186.242 20.9924 186.242 20.4716V15.695C186.242 15.1742 186.664 14.752 187.185 14.752H206.591C207.112 14.752 207.534 15.1742 207.534 15.695V20.4631Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M322.335 14.752C326.976 14.752 330.099 16.1114 331.862 18.3333C333.639 20.5553 333.707 20.6282 333.707 20.6282L328.522 24.8885C326.799 22.1763 325.478 21.2369 323.41 21.2126C321.551 21.2126 320.112 21.7683 319.093 22.8793C318.087 23.9903 316.64 25.2708 316.64 29.7435C316.64 33.6103 317.611 35.7867 318.617 37.0709C319.636 38.3405 321.096 38.9755 322.997 38.9755C324.759 38.9755 326.069 38.5369 326.855 37.8155C327.64 37.0941 327.452 36.3077 327.562 34.4465L327.583 34.1342H323.333C322.812 34.1342 322.39 33.712 322.39 33.1912V28.8017C322.39 28.2779 322.817 27.8544 323.34 27.8587L334.6 27.9512L334.549 43.4541L330.505 44.9305L329.555 42.2879C328.293 44.318 324.699 45.5255 322.074 45.3894C317.419 45.3894 313.844 43.1324 312.068 40.593C310.305 38.0536 309.423 34.3672 309.423 29.5338C309.423 24.6137 310.881 21.9401 312.699 19.4728C314.531 17.0056 317.377 14.752 322.335 14.752Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M299.409 14.9071C302.273 14.9071 305.801 17.0513 306.756 18.8826C307.723 20.7139 308.177 21.5401 308.177 24.1281C308.177 26.6707 308.057 28.1972 306.65 30.5526C305.589 31.8051 304.52 32.8259 303.022 33.2143L309.314 45.0534C309.398 45.2105 309.284 45.3998 309.106 45.3998H301.237L296.07 34.6225L293.77 34.5523V44.4568C293.77 44.9776 293.348 45.3998 292.827 45.3998H287.111C286.59 45.3998 286.168 44.9776 286.168 44.4568V15.229C286.168 14.9664 286.382 14.7545 286.645 14.7575L299.409 14.9071ZM293.82 28.1094L298.167 28.1266C299.763 28.1266 300.471 26.0028 300.471 24.7664C300.471 23.5299 299.417 21.4844 297.887 21.351L293.82 21.3381V28.1094Z"
        fillRule="evenodd"
        clipRule="evenodd"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M235.027 20.3316C235.027 20.8524 234.605 21.2746 234.084 21.2746H224.123V26.5819H232.573C233.094 26.5819 233.516 27.0041 233.516 27.525V32.0739C233.516 32.5948 233.094 33.017 232.573 33.017H224.114V38.7872H234.084C234.605 38.7872 235.027 39.2094 235.027 39.7302V44.4568C235.027 44.9776 234.605 45.3998 234.084 45.3998H217.383C216.863 45.3998 216.44 44.9776 216.44 44.4568V15.695C216.44 15.1742 216.863 14.752 217.383 14.752H234.084C234.605 14.752 235.027 15.1742 235.027 15.695V20.3316Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M283.238 20.3316C283.238 20.8524 282.816 21.2746 282.295 21.2746H272.335V26.5819H280.785C281.305 26.5819 281.728 27.0041 281.728 27.525V32.0739C281.728 32.5948 281.305 33.017 280.785 33.017H272.326V38.7872H282.295C282.816 38.7872 283.238 39.2094 283.238 39.7302V44.4568C283.238 44.9776 282.816 45.3998 282.295 45.3998H265.595C265.074 45.3998 264.652 44.9776 264.652 44.4568V15.695C264.652 15.1742 265.074 14.752 265.595 14.752H282.295C282.816 14.752 283.238 15.1742 283.238 15.695V20.3316Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M257.955 38.6321L254.003 39.4562L254.053 15.7099C254.054 15.1908 254.475 14.7703 254.994 14.7689L260.549 14.7544C261.071 14.7531 261.495 15.1757 261.495 15.6974V44.3551C261.495 44.8755 261.073 45.2975 260.553 45.2981L254.971 45.3053C254.63 45.3058 254.316 45.1226 254.149 44.8261L241.166 21.8412L245.221 20.3078V44.4568C245.221 44.9776 244.799 45.3998 244.278 45.3998H238.753C238.232 45.3998 237.81 44.9776 237.81 44.4568V15.7886C237.81 15.2714 238.226 14.8507 238.744 14.8456L244.42 14.7896C244.769 14.7861 245.091 14.9756 245.258 15.2821L257.955 38.6321Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M361.55 14.752C361.917 14.752 362.155 15.141 361.987 15.4679L352.658 33.6043V44.4174C352.658 44.96 352.218 45.3998 351.675 45.3998H346.022C345.479 45.3998 345.04 44.96 345.04 44.4174V34.0442L335.304 15.4715C335.132 15.1445 335.37 14.7522 335.739 14.7522L343.412 14.752C343.607 14.7519 343.784 14.8681 343.862 15.0475L348.807 26.4226L353.859 15.0439C353.938 14.8664 354.114 14.752 354.308 14.752H361.55Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M107.543 65.7376C107.961 65.7376 108.312 65.8465 108.598 66.0643C108.887 66.2786 109.105 66.5805 109.252 66.9698C109.402 67.3591 109.477 67.813 109.477 68.3309C109.477 68.8558 109.402 69.3059 109.252 69.6809C109.102 70.056 108.882 70.3436 108.593 70.5436C108.303 70.7436 107.953 70.8436 107.543 70.8436C107.118 70.8436 106.759 70.7401 106.466 70.533C106.176 70.3223 105.957 70.0292 105.807 69.6542C105.66 69.2757 105.587 68.8344 105.587 68.3309C105.587 67.8344 105.66 67.3913 105.807 67.002C105.953 66.6091 106.171 66.3002 106.46 66.0751C106.75 65.8501 107.111 65.7376 107.543 65.7376Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M49.8327 69.5311C49.8327 69.8346 49.7541 70.115 49.597 70.3721C49.4434 70.6292 49.2236 70.8365 48.9378 70.9937C48.6521 71.1473 48.3146 71.2241 47.9253 71.2242C47.5217 71.2242 47.1894 71.133 46.9286 70.9509C46.6679 70.7687 46.5375 70.499 46.5375 70.1419C46.5375 69.8919 46.6036 69.6882 46.7357 69.5311C46.8679 69.3703 47.0484 69.2453 47.277 69.156C47.5056 69.0667 47.7645 69.0024 48.0538 68.9631C48.1824 68.9452 48.3344 68.9236 48.5094 68.8986C48.6844 68.8736 48.8613 68.8451 49.0398 68.813C49.2184 68.7808 49.3791 68.7433 49.5219 68.7004C49.6683 68.6576 49.772 68.6111 49.8327 68.5611V69.5311Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M309.868 69.5311C309.868 69.8346 309.79 70.115 309.632 70.3721C309.479 70.6292 309.259 70.8365 308.973 70.9937C308.688 71.1473 308.35 71.2242 307.961 71.2242C307.557 71.2242 307.225 71.133 306.964 70.9509C306.703 70.7687 306.573 70.499 306.573 70.1419C306.573 69.8919 306.639 69.6882 306.771 69.5311C306.903 69.3703 307.084 69.2453 307.312 69.156C307.541 69.0667 307.8 69.0024 308.089 68.9631C308.218 68.9452 308.37 68.9236 308.545 68.8986C308.72 68.8736 308.897 68.8451 309.075 68.813C309.254 68.7808 309.415 68.7433 309.557 68.7004C309.704 68.6576 309.807 68.6111 309.868 68.5611V69.5311Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M356.739 69.5311C356.739 69.8346 356.66 70.115 356.503 70.3721C356.35 70.6292 356.13 70.8365 355.844 70.9937C355.558 71.1473 355.221 71.2242 354.831 71.2242C354.428 71.2242 354.096 71.133 353.835 70.9509C353.574 70.7687 353.444 70.499 353.444 70.1419C353.444 69.8919 353.51 69.6882 353.642 69.5311C353.774 69.3703 353.955 69.2453 354.183 69.156C354.412 69.0667 354.671 69.0024 354.96 68.9631C355.088 68.9452 355.24 68.9236 355.416 68.8986C355.59 68.8736 355.767 68.8451 355.946 68.813C356.125 68.7808 356.285 68.7433 356.428 68.7004C356.574 68.6576 356.678 68.6111 356.739 68.5611V69.5311Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M92.9286 65.657C93.3 65.657 93.6252 65.741 93.9038 65.9089C94.1859 66.0768 94.4056 66.3072 94.5627 66.6C94.7198 66.8893 94.8004 67.2199 94.804 67.5914H90.9343C90.953 67.269 91.0352 66.9706 91.1818 66.6965C91.3497 66.3858 91.5838 66.1357 91.8838 65.9464C92.1838 65.7535 92.5321 65.657 92.9286 65.657Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M243.592 65.684C244.028 65.684 244.392 65.8053 244.685 66.0482C244.978 66.2911 245.196 66.618 245.339 67.0287C245.485 67.4359 245.559 67.8915 245.559 68.3951C245.559 68.8951 245.485 69.3488 245.339 69.756C245.196 70.1631 244.978 70.4884 244.685 70.7312C244.392 70.9705 244.028 71.0902 243.592 71.0902C243.146 71.0902 242.774 70.9705 242.478 70.7312C242.185 70.4884 241.965 70.1632 241.819 69.756C241.676 69.3488 241.604 68.8951 241.604 68.3951C241.604 67.8915 241.676 67.4359 241.819 67.0287C241.965 66.618 242.185 66.2911 242.478 66.0482C242.774 65.8053 243.146 65.684 243.592 65.684Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M270.937 65.657C271.308 65.657 271.633 65.741 271.912 65.9089C272.194 66.0768 272.414 66.3072 272.571 66.6C272.728 66.8893 272.809 67.2199 272.812 67.5914H268.943C268.961 67.269 269.043 66.9706 269.19 66.6965C269.358 66.3858 269.592 66.1357 269.892 65.9464C270.192 65.7535 270.54 65.657 270.937 65.657Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M322.964 65.657C323.336 65.657 323.661 65.741 323.94 65.9089C324.222 66.0768 324.442 66.3072 324.599 66.6C324.756 66.8893 324.836 67.2199 324.84 67.5914H320.97C320.989 67.269 321.071 66.9706 321.218 66.6965C321.386 66.3858 321.62 66.1357 321.92 65.9464C322.22 65.7535 322.568 65.657 322.964 65.657Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M346.584 65.657C346.955 65.657 347.281 65.741 347.559 65.9089C347.841 66.0768 348.061 66.3072 348.218 66.6C348.376 66.8893 348.456 67.2199 348.459 67.5914H344.59C344.608 67.269 344.691 66.9706 344.837 66.6965C345.005 66.3858 345.239 66.1357 345.539 65.9464C345.839 65.7535 346.188 65.657 346.584 65.657Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M368.126 65.657C368.497 65.657 368.823 65.741 369.101 65.9089C369.383 66.0768 369.603 66.3072 369.76 66.6C369.917 66.8893 369.998 67.2199 370.001 67.5914H366.132C366.15 67.269 366.233 66.9706 366.379 66.6965C366.547 66.3858 366.781 66.1357 367.081 65.9464C367.381 65.7535 367.729 65.657 368.126 65.657Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M279.908 65.7376C280.325 65.7376 280.677 65.8465 280.963 66.0643C281.252 66.2822 281.47 66.5877 281.617 66.9806C281.767 67.3735 281.842 67.8361 281.842 68.3682C281.842 68.9004 281.767 69.3668 281.617 69.7668C281.467 70.1668 281.247 70.4793 280.958 70.7043C280.668 70.9257 280.318 71.0365 279.908 71.0365C279.483 71.0365 279.123 70.9223 278.831 70.6937C278.541 70.4616 278.321 70.1454 278.171 69.7454C278.025 69.3418 277.952 68.8825 277.952 68.3682C277.952 67.8575 278.025 67.4038 278.171 67.0073C278.318 66.6108 278.536 66.3001 278.825 66.0751C279.115 65.8501 279.475 65.7376 279.908 65.7376Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M20.8646 63.171C21.3611 63.171 21.7666 63.255 22.0809 63.4229C22.3987 63.5872 22.6328 63.8176 22.7829 64.114C22.9364 64.4105 23.0131 64.7534 23.0131 65.1427C23.0131 65.532 22.9364 65.8769 22.7829 66.1769C22.6328 66.4769 22.4005 66.7127 22.0862 66.8841C21.7719 67.0556 21.3681 67.1413 20.8752 67.1413H19.0428V63.171H20.8646Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M129.709 63.171C130.205 63.171 130.611 63.255 130.925 63.4229C131.243 63.5872 131.477 63.8176 131.627 64.114C131.781 64.4105 131.857 64.7534 131.857 65.1427C131.857 65.532 131.781 65.8769 131.627 66.1769C131.477 66.4769 131.245 66.7127 130.93 66.8841C130.616 67.0556 130.212 67.1413 129.719 67.1413H127.887V63.171H129.709Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M184.54 63.23C185.283 63.23 185.905 63.3692 186.405 63.6478C186.908 63.9229 187.289 64.3391 187.546 64.8964C187.803 65.45 187.932 66.1465 187.932 66.9859C187.932 67.8253 187.803 68.5255 187.546 69.0863C187.289 69.6434 186.905 70.0632 186.394 70.3454C185.883 70.624 185.245 70.7632 184.481 70.7632H182.847V63.23H184.54Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M209.238 63.7604L210.723 68.1808H207.67L209.152 63.7604H209.238Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M335.849 63.23C336.592 63.23 337.214 63.3692 337.714 63.6478C338.217 63.9229 338.598 64.3391 338.855 64.8964C339.112 65.45 339.241 66.1465 339.241 66.9859C339.241 67.8253 339.112 68.5255 338.855 69.0863C338.598 69.6434 338.214 70.0632 337.703 70.3454C337.192 70.624 336.555 70.7632 335.79 70.7632H334.156V63.23H335.849Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M394.106 50.6777C397.361 50.6777 400 53.3165 400 56.5716V79.3558C400 82.6108 397.361 85.2495 394.106 85.2496H5.89382C2.63876 85.2496 1.16132e-07 82.6109 0 79.3558V56.5716C0 53.3165 2.63875 50.6777 5.89382 50.6777H394.106ZM107.007 64.1463C106.375 64.1463 105.801 64.3087 105.287 64.6337C104.773 64.9551 104.363 65.4286 104.06 66.0537C103.76 66.6752 103.61 67.4379 103.61 68.3415C103.61 69.238 103.76 69.9846 104.06 70.5811C104.363 71.174 104.771 71.6206 105.282 71.9206C105.796 72.217 106.369 72.3654 107.001 72.3654C107.473 72.3654 107.864 72.2939 108.175 72.1511C108.489 72.0082 108.741 71.8313 108.93 71.6206C109.123 71.4099 109.27 71.2045 109.37 71.0045H109.466V72.5636C109.466 73.1708 109.286 73.6068 108.925 73.8711C108.564 74.1389 108.109 74.2728 107.559 74.2728C107.169 74.2728 106.846 74.2193 106.589 74.1121C106.335 74.0086 106.133 73.8764 105.983 73.7157C105.833 73.5585 105.719 73.3994 105.641 73.2386L103.894 73.662C104.012 74.0442 104.222 74.3925 104.526 74.7068C104.83 75.0211 105.232 75.2712 105.732 75.4569C106.232 75.6462 106.83 75.741 107.527 75.741C108.266 75.741 108.927 75.6265 109.509 75.3979C110.091 75.1694 110.55 74.8247 110.886 74.364C111.222 73.9032 111.39 73.3209 111.39 72.6173V64.2533H109.477V65.6142H109.37C109.273 65.4142 109.132 65.2017 108.946 64.9767C108.761 64.7481 108.511 64.5534 108.196 64.3926C107.886 64.2283 107.489 64.1463 107.007 64.1463ZM112.724 64.2533L115.708 72.6548L115.542 73.0994C115.424 73.41 115.28 73.6316 115.108 73.7638C114.94 73.8995 114.746 73.9693 114.524 73.9728C114.303 73.9764 114.051 73.9371 113.769 73.855L113.319 75.3659C113.451 75.4195 113.628 75.466 113.849 75.5052C114.074 75.5481 114.319 75.5695 114.583 75.5695C115.09 75.5695 115.526 75.4855 115.891 75.3176C116.258 75.1533 116.569 74.914 116.823 74.5998C117.076 74.289 117.28 73.9156 117.434 73.4799L120.729 64.2533H118.666L116.764 70.4685H116.678L114.781 64.2533H112.724ZM378.996 61.1994C379.36 61.6708 379.687 62.278 379.977 63.0209C380.27 63.7639 380.5 64.5694 380.668 65.4374C380.839 66.3053 380.925 67.1627 380.925 68.0093C380.925 68.6414 380.875 69.2845 380.775 69.9381C380.678 70.5917 380.543 71.2242 380.368 71.8349C380.196 72.4457 379.993 73.0067 379.757 73.5175C379.525 74.0282 379.271 74.4605 378.996 74.8141H380.823C381.527 73.8604 382.056 72.8225 382.409 71.701C382.766 70.5758 382.945 69.3451 382.945 68.0093C382.945 66.6698 382.766 65.4391 382.409 64.3176C382.056 63.1924 381.527 62.153 380.823 61.1994H378.996ZM201.398 60.1866C200.694 61.1403 200.164 62.1799 199.806 63.305C199.453 64.4266 199.276 65.6573 199.276 66.9967C199.276 68.3326 199.453 69.5633 199.806 70.6884C200.164 71.8099 200.694 72.8477 201.398 73.8013H203.225C202.86 73.3299 202.532 72.7244 202.239 71.9851C201.95 71.2421 201.719 70.4365 201.548 69.5686C201.38 68.7007 201.296 67.8432 201.296 66.9967C201.296 66.3609 201.344 65.716 201.441 65.0623C201.541 64.4087 201.676 63.7782 201.848 63.171C202.023 62.5603 202.228 61.9993 202.464 61.4885C202.7 60.9742 202.953 60.5402 203.225 60.1866H201.398ZM48.4235 64.1463C47.8484 64.1463 47.3234 64.232 46.8483 64.4034C46.3733 64.5713 45.9714 64.8248 45.6428 65.1641C45.3142 65.4999 45.0784 65.9179 44.9356 66.4179L46.7465 66.6751C46.843 66.393 47.0287 66.1483 47.3037 65.9411C47.5823 65.7339 47.9593 65.6303 48.4343 65.6303C48.8844 65.6303 49.229 65.7411 49.4683 65.9625C49.7076 66.184 49.8274 66.4966 49.8274 66.9003V66.9323C49.8274 67.1179 49.7577 67.2555 49.6184 67.3448C49.4827 67.4305 49.2648 67.4949 48.9648 67.5378C48.6647 67.577 48.2735 67.6217 47.7913 67.6717C47.3913 67.7146 47.0037 67.7844 46.6287 67.8808C46.2572 67.9737 45.9232 68.1112 45.6267 68.2934C45.3303 68.4755 45.0962 68.7184 44.9247 69.022C44.7534 69.3256 44.6676 69.7096 44.6676 70.1739C44.6676 70.7132 44.7872 71.1671 45.0265 71.535C45.2694 71.9028 45.5981 72.1814 46.0123 72.3707C46.4302 72.5564 46.9001 72.6493 47.4216 72.6493C47.8502 72.6493 48.2235 72.5903 48.5414 72.4724C48.8628 72.351 49.1291 72.1921 49.3398 71.9956C49.5541 71.7957 49.7202 71.5812 49.838 71.3526H49.9023V72.4833H51.7669V66.9753C51.7669 66.4288 51.6669 65.9732 51.4669 65.6089C51.2704 65.2446 51.0096 64.957 50.6846 64.7462C50.3595 64.5319 50.0005 64.3784 49.6076 64.2856C49.2147 64.1927 48.82 64.1463 48.4235 64.1463ZM293.567 61.3601C292.799 61.3601 292.111 61.4957 291.504 61.7671C290.896 62.035 290.416 62.412 290.062 62.8977C289.712 63.3835 289.537 63.9497 289.537 64.5961C289.537 65.3819 289.798 66.0126 290.319 66.4877C290.844 66.9592 291.559 67.3109 292.463 67.543L293.711 67.8647C294.104 67.9647 294.447 68.0789 294.74 68.2075C295.036 68.3325 295.267 68.4897 295.431 68.679C295.595 68.8647 295.679 69.1006 295.683 69.3862C295.679 69.7005 295.585 69.9757 295.399 70.2114C295.213 70.4435 294.956 70.6258 294.627 70.7579C294.302 70.8865 293.924 70.9509 293.491 70.9509C293.077 70.9509 292.702 70.8882 292.366 70.7632C292.034 70.6382 291.764 70.4488 291.557 70.1953C291.35 69.9417 291.232 69.6238 291.203 69.2417H289.248C289.276 69.9703 289.466 70.5883 289.816 71.0955C290.169 71.6026 290.659 71.9885 291.284 72.2528C291.913 72.5171 292.654 72.6493 293.508 72.6493C294.386 72.6493 295.135 72.5137 295.753 72.2422C296.374 71.9672 296.849 71.5867 297.178 71.101C297.506 70.6116 297.671 70.0453 297.671 69.4024C297.671 68.9274 297.581 68.513 297.403 68.1594C297.224 67.8058 296.981 67.5039 296.674 67.2539C296.371 67.0039 296.026 66.7966 295.64 66.6323C295.258 66.468 294.859 66.3376 294.445 66.2411L293.416 65.9839C293.191 65.9304 292.968 65.8643 292.747 65.7857C292.525 65.7071 292.323 65.6106 292.141 65.4963C291.959 65.3785 291.814 65.2355 291.707 65.0676C291.604 64.8998 291.552 64.7015 291.552 64.473C291.555 64.198 291.636 63.9533 291.793 63.739C291.95 63.5247 292.177 63.355 292.473 63.23C292.77 63.105 293.125 63.0423 293.54 63.0423C294.129 63.0423 294.608 63.1728 294.975 63.4335C295.347 63.6942 295.558 64.0587 295.608 64.5266H297.521C297.51 63.9087 297.337 63.362 297.001 62.8869C296.665 62.4083 296.203 62.035 295.613 61.7671C295.027 61.4956 294.345 61.3601 293.567 61.3601ZM308.459 64.1463C307.884 64.1463 307.359 64.232 306.884 64.4034C306.409 64.5713 306.007 64.8248 305.678 65.1641C305.35 65.4999 305.114 65.9179 304.971 66.4179L306.782 66.6751C306.878 66.393 307.064 66.1483 307.339 65.9411C307.618 65.7339 307.995 65.6303 308.47 65.6303C308.92 65.6303 309.264 65.7411 309.504 65.9625C309.743 66.184 309.863 66.4966 309.863 66.9003V66.9323C309.863 67.1179 309.793 67.2555 309.654 67.3448C309.518 67.4305 309.3 67.4949 309 67.5378C308.7 67.577 308.309 67.6217 307.827 67.6717C307.427 67.7146 307.039 67.7843 306.664 67.8808C306.293 67.9737 305.959 68.1112 305.662 68.2934C305.366 68.4755 305.132 68.7184 304.96 69.022C304.789 69.3256 304.703 69.7096 304.703 70.1739C304.703 70.7132 304.823 71.1671 305.062 71.535C305.305 71.9028 305.634 72.1814 306.048 72.3707C306.466 72.5564 306.936 72.6493 307.457 72.6493C307.886 72.6493 308.259 72.5903 308.577 72.4724C308.898 72.351 309.165 72.1921 309.375 71.9956C309.59 71.7956 309.756 71.5812 309.874 71.3526H309.938V72.4833H311.802V66.9753C311.802 66.4288 311.702 65.9732 311.502 65.6089C311.306 65.2446 311.045 64.957 310.72 64.7462C310.395 64.532 310.036 64.3784 309.643 64.2856C309.25 64.1927 308.855 64.1463 308.459 64.1463ZM355.33 64.1463C354.755 64.1463 354.229 64.232 353.754 64.4034C353.279 64.5713 352.878 64.8248 352.549 65.1641C352.22 65.4999 351.985 65.9179 351.842 66.4179L353.653 66.6751C353.749 66.393 353.935 66.1483 354.21 65.9411C354.488 65.7339 354.865 65.6303 355.34 65.6303C355.79 65.6303 356.135 65.7411 356.374 65.9625C356.614 66.184 356.734 66.4966 356.734 66.9003V66.9323C356.734 67.1179 356.664 67.2555 356.525 67.3448C356.389 67.4305 356.171 67.4949 355.871 67.5378C355.571 67.577 355.18 67.6217 354.697 67.6717C354.297 67.7146 353.91 67.7843 353.535 67.8808C353.163 67.9737 352.829 68.1112 352.533 68.2934C352.236 68.4755 352.002 68.7184 351.831 69.022C351.659 69.3256 351.574 69.7096 351.574 70.1739C351.574 70.7132 351.693 71.1671 351.933 71.535C352.176 71.9028 352.504 72.1814 352.919 72.3707C353.337 72.5564 353.806 72.6493 354.328 72.6493C354.756 72.6493 355.13 72.5903 355.448 72.4724C355.769 72.351 356.035 72.1921 356.246 71.9956C356.46 71.7956 356.626 71.5812 356.744 71.3526H356.809V72.4833H358.673V66.9753C358.673 66.4288 358.573 65.9732 358.373 65.6089C358.177 65.2446 357.916 64.957 357.591 64.7462C357.266 64.532 356.907 64.3784 356.514 64.2856C356.121 64.1927 355.726 64.1463 355.33 64.1463ZM92.9019 64.1463C92.116 64.1463 91.4318 64.3265 90.8496 64.6873C90.2674 65.0445 89.8138 65.5446 89.4887 66.1875C89.1673 66.8268 89.0066 67.57 89.0066 68.4165C89.0067 69.2773 89.1673 70.0257 89.4887 70.6615C89.8102 71.2937 90.2692 71.7832 90.8657 72.1296C91.4658 72.4725 92.1785 72.644 93.0036 72.644C93.643 72.644 94.211 72.5475 94.7075 72.3546C95.204 72.1581 95.6112 71.883 95.9291 71.5294C96.2505 71.1723 96.4684 70.7544 96.5827 70.2758L94.7718 70.0721C94.686 70.3042 94.5593 70.499 94.3914 70.6562C94.2236 70.8133 94.0251 70.933 93.7965 71.0151C93.5679 71.0937 93.3125 71.133 93.0303 71.133C92.6089 71.133 92.2409 71.0438 91.9266 70.8652C91.6123 70.6831 91.3677 70.4222 91.1926 70.0829C91.0235 69.7516 90.9364 69.3567 90.9306 68.8986H96.6631V68.3039C96.6631 67.5825 96.5631 66.9608 96.3631 66.4393C96.1631 65.9143 95.888 65.482 95.538 65.1427C95.1915 64.8034 94.7914 64.5534 94.3378 64.3926C93.8877 64.2283 93.4091 64.1463 92.9019 64.1463ZM243.581 64.1463C242.778 64.1463 242.081 64.3231 241.492 64.6767C240.902 65.0303 240.445 65.5267 240.12 66.1661C239.799 66.8054 239.638 67.5503 239.638 68.4004C239.638 69.2505 239.799 69.9937 240.12 70.6295C240.445 71.2652 240.902 71.7599 241.492 72.1135C242.081 72.4671 242.778 72.644 243.581 72.644C244.385 72.644 245.082 72.4671 245.671 72.1135C246.26 71.7599 246.716 71.2652 247.037 70.6295C247.362 69.9937 247.525 69.2505 247.525 68.4004C247.525 67.5503 247.362 66.8054 247.037 66.1661C246.716 65.5268 246.26 65.0303 245.671 64.6767C245.082 64.3231 244.385 64.1463 243.581 64.1463ZM262.281 64.1463C261.624 64.1463 261.043 64.2497 260.54 64.4568C260.04 64.6605 259.648 64.95 259.366 65.325C259.088 65.6965 258.95 66.1359 258.954 66.6431C258.95 67.2431 259.138 67.7396 259.516 68.1324C259.895 68.5217 260.479 68.7988 261.268 68.9631L262.672 69.2578C263.051 69.3399 263.329 69.4578 263.508 69.6114C263.69 69.765 263.781 69.9596 263.781 70.1953C263.781 70.4738 263.64 70.7079 263.358 70.8972C263.079 71.0865 262.71 71.1813 262.249 71.1813C261.802 71.1813 261.44 71.0865 261.161 70.8972C260.883 70.7079 260.7 70.4274 260.615 70.056L258.723 70.2383C258.841 70.9955 259.207 71.5867 259.822 72.0118C260.436 72.4332 261.247 72.644 262.254 72.644C262.94 72.644 263.547 72.5332 264.076 72.3118C264.605 72.0903 265.017 71.783 265.314 71.3902C265.614 70.9937 265.765 70.5363 265.769 70.0185C265.765 69.4292 265.572 68.9524 265.19 68.5881C264.812 68.2237 264.233 67.9575 263.454 67.7896L262.051 67.4896C261.633 67.3932 261.333 67.2699 261.15 67.1199C260.972 66.9699 260.884 66.7751 260.888 66.5358C260.884 66.2572 261.018 66.0305 261.29 65.8555C261.565 65.6805 261.904 65.5928 262.308 65.5928C262.608 65.5928 262.861 65.6412 263.069 65.7376C263.276 65.834 263.44 65.9608 263.561 66.1179C263.686 66.2751 263.774 66.4431 263.824 66.6217L265.592 66.4287C265.46 65.7287 265.115 65.1731 264.558 64.7624C264.004 64.3516 263.245 64.1463 262.281 64.1463ZM270.91 64.1463C270.124 64.1463 269.44 64.3266 268.858 64.6873C268.276 65.0445 267.822 65.5446 267.497 66.1875C267.175 66.8268 267.015 67.57 267.015 68.4165C267.015 69.2773 267.175 70.0257 267.497 70.6615C267.818 71.2937 268.277 71.7832 268.874 72.1296C269.474 72.4725 270.187 72.644 271.012 72.644C271.651 72.644 272.219 72.5475 272.716 72.3546C273.212 72.1581 273.619 71.883 273.937 71.5294C274.259 71.1723 274.477 70.7544 274.591 70.2758L272.78 70.0721C272.694 70.3042 272.567 70.499 272.4 70.6562C272.232 70.8133 272.033 70.933 271.805 71.0151C271.576 71.0937 271.321 71.133 271.039 71.133C270.617 71.133 270.249 71.0438 269.935 70.8652C269.621 70.6831 269.376 70.4222 269.201 70.0829C269.032 69.7516 268.945 69.3567 268.939 68.8986H274.671V68.3039C274.671 67.5825 274.571 66.9608 274.371 66.4393C274.171 65.9143 273.896 65.482 273.546 65.1427C273.2 64.8034 272.8 64.5533 272.346 64.3926C271.896 64.2283 271.417 64.1463 270.91 64.1463ZM322.938 64.1463C322.152 64.1463 321.468 64.3266 320.886 64.6873C320.304 65.0445 319.85 65.5446 319.525 66.1875C319.203 66.8268 319.043 67.57 319.043 68.4165C319.043 69.2773 319.203 70.0257 319.525 70.6615C319.846 71.2937 320.305 71.7832 320.902 72.1296C321.502 72.4725 322.214 72.644 323.04 72.644C323.679 72.644 324.247 72.5475 324.743 72.3546C325.24 72.1581 325.647 71.883 325.965 71.5294C326.286 71.1723 326.504 70.7544 326.619 70.2758L324.808 70.0721C324.722 70.3042 324.595 70.499 324.427 70.6562C324.26 70.8133 324.061 70.933 323.833 71.0151C323.604 71.0937 323.349 71.133 323.066 71.133C322.645 71.133 322.277 71.0438 321.963 70.8652C321.648 70.6831 321.404 70.4222 321.229 70.0829C321.059 69.7516 320.972 69.3567 320.967 68.8986H326.699V68.3039C326.699 67.5825 326.599 66.9608 326.399 66.4393C326.199 65.9143 325.924 65.482 325.574 65.1427C325.227 64.8034 324.827 64.5533 324.374 64.3926C323.924 64.2283 323.445 64.1463 322.938 64.1463ZM346.557 64.1463C345.771 64.1463 345.087 64.3266 344.505 64.6873C343.923 65.0445 343.469 65.5446 343.144 66.1875C342.823 66.8268 342.662 67.57 342.662 68.4165C342.662 69.2773 342.823 70.0257 343.144 70.6615C343.466 71.2937 343.925 71.7832 344.521 72.1296C345.121 72.4725 345.834 72.644 346.659 72.644C347.298 72.644 347.866 72.5475 348.363 72.3546C348.859 72.1581 349.267 71.883 349.585 71.5294C349.906 71.1723 350.124 70.7544 350.238 70.2758L348.427 70.0721C348.341 70.3042 348.215 70.499 348.047 70.6562C347.879 70.8133 347.681 70.933 347.452 71.0151C347.224 71.0937 346.968 71.133 346.686 71.133C346.264 71.133 345.896 71.0438 345.582 70.8652C345.268 70.6831 345.023 70.4222 344.848 70.0829C344.679 69.7516 344.592 69.3567 344.586 68.8986H350.319V68.3039C350.319 67.5825 350.219 66.9608 350.019 66.4393C349.819 65.9143 349.543 65.482 349.193 65.1427C348.847 64.8034 348.447 64.5533 347.993 64.3926C347.543 64.2283 347.064 64.1463 346.557 64.1463ZM368.099 64.1463C367.313 64.1463 366.629 64.3266 366.047 64.6873C365.465 65.0445 365.011 65.5446 364.686 66.1875C364.365 66.8268 364.204 67.57 364.204 68.4165C364.204 69.2773 364.365 70.0257 364.686 70.6615C365.008 71.2937 365.467 71.7832 366.063 72.1296C366.663 72.4725 367.376 72.644 368.201 72.644C368.84 72.644 369.408 72.5475 369.905 72.3546C370.401 72.1581 370.809 71.883 371.126 71.5294C371.448 71.1723 371.666 70.7544 371.78 70.2758L369.969 70.0721C369.883 70.3042 369.757 70.499 369.589 70.6562C369.421 70.8133 369.223 70.933 368.994 71.0151C368.766 71.0937 368.51 71.133 368.228 71.133C367.806 71.133 367.438 71.0438 367.124 70.8652C366.81 70.6831 366.565 70.4222 366.39 70.0829C366.221 69.7516 366.134 69.3567 366.128 68.8986H371.86V68.3039C371.86 67.5825 371.76 66.9608 371.56 66.4393C371.36 65.9143 371.085 65.482 370.735 65.1427C370.389 64.8034 369.989 64.5533 369.535 64.3926C369.085 64.2283 368.606 64.1463 368.099 64.1463ZM281.804 61.5099V65.6142H281.724C281.624 65.4142 281.483 65.2017 281.301 64.9767C281.119 64.7481 280.872 64.5534 280.561 64.3926C280.25 64.2283 279.854 64.1463 279.372 64.1463C278.739 64.1463 278.166 64.3087 277.652 64.6337C277.137 64.9551 276.728 65.4321 276.425 66.0643C276.125 66.693 275.975 67.4646 275.975 68.379C275.975 69.2826 276.123 70.0507 276.419 70.6829C276.716 71.3151 277.12 71.7975 277.63 72.1296C278.141 72.4618 278.72 72.6278 279.366 72.6279C279.838 72.6279 280.229 72.5493 280.54 72.3921C280.85 72.235 281.101 72.0456 281.29 71.8241C281.479 71.5992 281.624 71.3866 281.724 71.1866H281.842V72.4833H283.749V61.5099H281.804ZM157.081 70.2542C156.756 70.2542 156.478 70.3687 156.246 70.5972C156.014 70.8258 155.899 71.1009 155.903 71.4224C155.899 71.7509 156.014 72.0295 156.246 72.2581C156.478 72.4867 156.756 72.6011 157.081 72.6011C157.292 72.6011 157.485 72.5493 157.66 72.4457C157.839 72.3386 157.982 72.1956 158.089 72.0171C158.2 71.8385 158.257 71.6402 158.26 71.4224C158.257 71.1009 158.137 70.8258 157.901 70.5972C157.669 70.3686 157.396 70.2542 157.081 70.2542ZM192.209 70.2542C191.884 70.2542 191.605 70.3687 191.373 70.5972C191.141 70.8258 191.026 71.1009 191.03 71.4224C191.026 71.7509 191.141 72.0295 191.373 72.2581C191.605 72.4867 191.884 72.6011 192.209 72.6011C192.419 72.6011 192.612 72.5493 192.787 72.4457C192.966 72.3386 193.109 72.1956 193.216 72.0171C193.327 71.8385 193.384 71.6402 193.387 71.4224C193.384 71.1009 193.264 70.8258 193.028 70.5972C192.796 70.3686 192.523 70.2542 192.209 70.2542ZM225.376 62.2817V64.2533H224.208V65.7535H225.376V70.3293C225.373 70.8436 225.483 71.2724 225.708 71.6153C225.937 71.9582 226.246 72.2117 226.635 72.376C227.025 72.5367 227.462 72.6101 227.948 72.5959C228.223 72.5887 228.455 72.5637 228.645 72.5208C228.837 72.478 228.986 72.4386 229.089 72.4029L228.763 70.8866C228.709 70.9009 228.63 70.9169 228.527 70.9348C228.427 70.9526 228.316 70.9615 228.195 70.9615C228.034 70.9615 227.887 70.9366 227.755 70.8866C227.623 70.8366 227.516 70.7435 227.434 70.6078C227.355 70.4686 227.316 70.2685 227.316 70.0079V65.7535H228.939V64.2533H227.316V62.2817H225.376ZM299.904 62.2817V64.2533H298.736V65.7535H299.904V70.3293C299.9 70.8436 300.011 71.2724 300.236 71.6153C300.464 71.9582 300.774 72.2117 301.163 72.376C301.552 72.5367 301.99 72.6101 302.475 72.5959C302.75 72.5887 302.983 72.5637 303.172 72.5208C303.365 72.4779 303.513 72.4386 303.617 72.4029L303.29 70.8866C303.236 70.9009 303.158 70.9169 303.054 70.9348C302.954 70.9526 302.843 70.9615 302.722 70.9615C302.561 70.9615 302.415 70.9366 302.283 70.8866C302.151 70.8366 302.043 70.7435 301.961 70.6078C301.883 70.4686 301.843 70.2685 301.843 70.0079V65.7535H303.467V64.2533H301.843V62.2817H299.904ZM314.299 62.2817V64.2533H313.131V65.7535H314.299V70.3293C314.296 70.8436 314.406 71.2724 314.631 71.6153C314.86 71.9582 315.169 72.2117 315.559 72.376C315.948 72.5367 316.385 72.6101 316.871 72.5959C317.146 72.5887 317.378 72.5637 317.568 72.5208C317.761 72.4779 317.909 72.4386 318.013 72.4029L317.686 70.8866C317.632 70.9009 317.553 70.9169 317.45 70.9348C317.35 70.9526 317.239 70.9615 317.118 70.9615C316.957 70.9615 316.81 70.9366 316.678 70.8866C316.546 70.8366 316.439 70.7435 316.357 70.6078C316.278 70.4686 316.239 70.2685 316.239 70.0079V65.7535H317.862V64.2533H316.239V62.2817H314.299ZM26.6795 64.2533V69.4935C26.6795 70.1507 26.7954 70.7115 27.0276 71.1758C27.2597 71.6365 27.5813 71.9885 27.992 72.2314C28.4063 72.4707 28.8833 72.5903 29.4226 72.5903C30.0405 72.5903 30.5605 72.4439 30.9819 72.1511C31.407 71.8582 31.7123 71.4811 31.898 71.0204H31.9839V72.4833H33.8644V64.2533H31.925V69.022C31.9249 69.4399 31.8373 69.7882 31.6623 70.0668C31.4908 70.3418 31.2712 70.5491 31.0034 70.6884C30.7355 70.8277 30.4584 70.8972 30.1727 70.8972C29.7084 70.8972 29.3333 70.7437 29.0476 70.4365C28.7618 70.1294 28.6189 69.7148 28.6189 69.1933V64.2533H26.6795ZM215.65 64.2533V69.4935C215.65 70.1507 215.766 70.7115 215.998 71.1758C216.23 71.6365 216.552 71.9885 216.963 72.2314C217.377 72.4707 217.854 72.5903 218.393 72.5903C219.011 72.5903 219.531 72.4439 219.953 72.1511C220.378 71.8582 220.683 71.4811 220.869 71.0204H220.955V72.4833H222.835V64.2533H220.896V69.022C220.896 69.4399 220.808 69.7882 220.633 70.0668C220.462 70.3418 220.242 70.5491 219.974 70.6884C219.706 70.8277 219.429 70.8972 219.143 70.8972C218.679 70.8972 218.304 70.7437 218.018 70.4365C217.733 70.1294 217.59 69.7148 217.59 69.1933V64.2533H215.65ZM17.055 61.5099V72.4833H19.0428V68.7755H21.1432C21.9897 68.7755 22.7024 68.62 23.2811 68.3092C23.8597 67.9949 24.2974 67.5646 24.5938 67.0181C24.8903 66.4716 25.0384 65.8463 25.0384 65.1427C25.0384 64.4462 24.8903 63.8246 24.5938 63.2781C24.3009 62.728 23.8667 62.2958 23.2917 61.9814C22.7202 61.6671 22.0128 61.5099 21.1699 61.5099H17.055ZM40.2633 64.1463C39.649 64.1463 39.1327 64.2819 38.7148 64.5533C38.3005 64.8248 37.9986 65.191 37.8093 65.6517H37.7129V64.2533H35.8591V72.4833H37.7985V67.6609C37.7985 67.2645 37.872 66.927 38.0184 66.6484C38.1684 66.3698 38.3737 66.1571 38.6345 66.0107C38.8988 65.8607 39.2006 65.7857 39.54 65.7857C40.04 65.7857 40.4312 65.9412 40.7134 66.2519C40.9991 66.5627 41.1421 66.9931 41.1421 67.543V72.4833H43.0815V67.2431C43.0851 66.5859 42.9691 66.0268 42.7334 65.5661C42.5013 65.1053 42.1724 64.7534 41.7474 64.5105C41.3259 64.2676 40.8312 64.1463 40.2633 64.1463ZM62.7188 64.1463C62.1223 64.1463 61.6061 64.2838 61.1703 64.5588C60.7381 64.8303 60.4309 65.1946 60.2487 65.6517H60.163C60.0059 65.1874 59.7342 64.8212 59.3485 64.5533C58.9663 64.2819 58.4967 64.1463 57.9395 64.1463C57.3894 64.1463 56.916 64.2801 56.5195 64.548C56.123 64.8123 55.8391 65.1803 55.6676 65.6517H55.5712V64.2533H53.7174V72.4833H55.6568V67.4788C55.6568 67.1395 55.7249 66.843 55.8606 66.5894C55.9963 66.3323 56.1785 66.1341 56.4071 65.9948C56.6357 65.8519 56.8892 65.7804 57.1678 65.7804C57.5786 65.7804 57.9108 65.9072 58.1644 66.1608C58.4216 66.4144 58.5503 66.7538 58.5503 67.1788V72.4833H60.4522V67.3503C60.4522 66.886 60.5827 66.509 60.8434 66.2197C61.1077 65.9268 61.4739 65.7804 61.9418 65.7804C62.3347 65.7804 62.667 65.9 62.9384 66.1394C63.2099 66.3751 63.3457 66.7484 63.3457 67.2592V72.4833H65.2907V66.9592C65.2907 66.0412 65.0512 65.3428 64.5726 64.8641C64.094 64.3855 63.476 64.1463 62.7188 64.1463ZM71.0866 61.5099V72.4833H78.2663V70.8169H73.0744V67.8219H77.8537V66.1555H73.0744V63.1763H78.2235V61.5099H71.0866ZM84.5702 64.1463C83.9558 64.1463 83.4396 64.2819 83.0216 64.5533C82.6073 64.8248 82.3055 65.191 82.1162 65.6517H82.0197V64.2533H80.1659V72.4833H82.1053V67.6609C82.1053 67.2645 82.1788 66.927 82.3252 66.6484C82.4752 66.3698 82.6806 66.1571 82.9413 66.0107C83.2056 65.8607 83.5075 65.7857 83.8468 65.7857C84.3469 65.7857 84.7381 65.9412 85.0202 66.2519C85.3059 66.5627 85.4489 66.9931 85.4489 67.543V72.4833H87.3884V67.2431C87.3919 66.5859 87.276 66.0268 87.0403 65.5661C86.8081 65.1053 86.4792 64.7534 86.0542 64.5105C85.6327 64.2676 85.1381 64.1463 84.5702 64.1463ZM102.301 64.1355C101.83 64.1355 101.41 64.2659 101.042 64.5266C100.678 64.7838 100.421 65.15 100.271 65.625H100.185V64.2533H98.3041V72.4833H100.244V67.645C100.244 67.295 100.324 66.9858 100.485 66.7179C100.646 66.4501 100.865 66.2412 101.144 66.0912C101.426 65.9376 101.744 65.8608 102.098 65.8608C102.262 65.8608 102.432 65.8733 102.607 65.8983C102.785 65.9197 102.916 65.9448 102.998 65.9734V64.1891C102.908 64.1712 102.796 64.1587 102.66 64.1516C102.528 64.1409 102.408 64.1355 102.301 64.1355ZM125.899 61.5099V72.4833H127.887V68.7755H129.987C130.834 68.7755 131.547 68.62 132.125 68.3092C132.704 67.9949 133.142 67.5646 133.438 67.0181C133.734 66.4716 133.883 65.8463 133.883 65.1427C133.883 64.4462 133.734 63.8246 133.438 63.2781C133.145 62.728 132.711 62.2958 132.136 61.9814C131.564 61.6671 130.857 61.5099 130.014 61.5099H125.899ZM134.897 61.5099L138.76 72.4833H141.214L145.082 61.5099H142.896L140.046 70.1472H139.933L137.077 61.5099H134.897ZM146.045 61.5099V63.1763H149.437V72.4833H151.409V63.1763H154.8V61.5099H146.045ZM163.752 61.5099V72.4833H170.573V70.8169H165.74V61.5099H163.752ZM170.416 61.5099V63.1763H173.808V72.4833H175.78V63.1763H179.171V61.5099H170.416ZM180.859 61.5099V72.4833H184.578C185.692 72.4833 186.646 72.2635 187.439 71.8241C188.235 71.3848 188.844 70.7543 189.266 69.9328C189.691 69.1113 189.903 68.1289 189.903 66.9859C189.903 65.8465 189.693 64.8678 189.271 64.0498C188.85 63.2318 188.246 62.6049 187.46 62.1691C186.678 61.7297 185.742 61.5099 184.653 61.5099H180.859ZM207.968 61.5099L204.105 72.4833H206.227L207.134 69.7774H211.26L212.169 72.4833H214.29L210.422 61.5099H207.968ZM230.738 61.5099V72.4833H232.678V67.6609C232.678 67.2645 232.753 66.927 232.903 66.6484C233.057 66.3698 233.267 66.1571 233.535 66.0107C233.807 65.8606 234.114 65.7857 234.457 65.7857C234.968 65.7857 235.364 65.9412 235.646 66.2519C235.932 66.5591 236.075 66.9895 236.075 67.543V72.4833H238.014V67.2431C238.014 66.5787 237.897 66.016 237.661 65.5553C237.429 65.0945 237.1 64.7445 236.675 64.5052C236.25 64.2659 235.752 64.1463 235.18 64.1463C234.551 64.1463 234.034 64.2819 233.626 64.5533C233.223 64.8212 232.924 65.1874 232.731 65.6517H232.635V61.5099H230.738ZM253.168 64.1355C252.697 64.1355 252.277 64.2659 251.909 64.5266C251.545 64.7838 251.288 65.15 251.138 65.625H251.052V64.2533H249.171V72.4833H251.111V67.645C251.111 67.295 251.191 66.9858 251.352 66.7179C251.513 66.4501 251.732 66.2412 252.011 66.0912C252.293 65.9376 252.611 65.8608 252.965 65.8608C253.129 65.8608 253.299 65.8733 253.474 65.8983C253.652 65.9197 253.783 65.9448 253.865 65.9734V64.1891C253.776 64.1712 253.663 64.1587 253.527 64.1516C253.395 64.1409 253.275 64.1355 253.168 64.1355ZM255.154 64.2533V72.4833H257.093V64.2533H255.154ZM332.168 61.5099V72.4833H335.887C337.001 72.4833 337.955 72.2635 338.748 71.8241C339.544 71.3848 340.154 70.7543 340.575 69.9328C341 69.1113 341.213 68.1289 341.213 66.9859C341.213 65.8465 341.002 64.8678 340.58 64.0498C340.159 63.2318 339.555 62.6049 338.769 62.1691C337.987 61.7297 337.051 61.5099 335.962 61.5099H332.168ZM360.624 61.5099V72.4833H362.563V61.5099H360.624ZM377.498 64.1355C377.027 64.1355 376.607 64.2659 376.239 64.5266C375.875 64.7838 375.618 65.15 375.468 65.625H375.382V64.2533H373.501V72.4833H375.441V67.645C375.441 67.295 375.522 66.9858 375.682 66.7179C375.843 66.4501 376.063 66.2412 376.341 66.0912C376.623 65.9376 376.941 65.8608 377.295 65.8608C377.459 65.8608 377.629 65.8733 377.804 65.8983C377.983 65.9197 378.113 65.9448 378.195 65.9734V64.1891C378.106 64.1712 377.993 64.1587 377.857 64.1516C377.725 64.1409 377.606 64.1355 377.498 64.1355ZM256.129 60.9795C255.821 60.9795 255.557 61.0832 255.336 61.2903C255.114 61.4939 255.003 61.7422 255.003 62.0351C255.003 62.3244 255.114 62.5727 255.336 62.7799C255.557 62.9834 255.821 63.0854 256.129 63.0854C256.439 63.0854 256.704 62.9834 256.922 62.7799C257.143 62.5727 257.254 62.3244 257.254 62.0351C257.254 61.7422 257.143 61.4939 256.922 61.2903C256.704 61.0831 256.439 60.9795 256.129 60.9795Z"
        fillRule="evenodd"
        clipRule="evenodd"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
    </svg>
  );
}

/**
 * The logo's width and height can be customized by changing the
 * `--logo-size` CSS variable in the className.
 *
 * The height is set to `--logo-size`, while the width is automatically
 * calculated as 4 times the height to preserve the logo's aspect ratio.
 *
 * @example
 * // Default size
 * <Logo />
 *
 * @example
 * // Customize size by changing --logo-size
 * <Logo className="[--logo-size:--spacing(20)]" />
 */

export function Logo({
  fill,
  outline,
  className,
  ...props
}: ComponentProps<"svg"> & { fill?: true | "none"; outline?: boolean }) {
  return (
    <svg
      viewBox="0 0 400 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
      className={cn(
        "[--logo-size:--spacing(16)]",
        "h-[calc(var(--logo-size))] w-[calc(var(--logo-size)*4)]",
        "shrink-0",
        className,
      )}
    >
      <path
        d="M77.6093 45.2617C77.6093 45.2617 78.4488 50.9953 78.2744 54.6774C78.1113 58.1206 77.8293 60.0784 76.8898 63.395C75.9122 66.8463 73.3181 71.8576 73.3181 71.8576C73.3102 71.8786 71.2666 77.2993 62.0538 82.4869C56.3604 85.6928 47.3391 85.9237 47.3241 85.9241C47.3241 85.9241 49.7286 83.5626 51.9882 80.3197C55.3975 75.4265 61.6267 67.7935 61.6267 67.7935L67.9901 60.504C67.9901 60.504 64.5369 63.9393 62.339 66.1551C59.0115 69.5096 57.0407 71.2927 53.8714 74.7971C51.2019 77.749 49.2887 79.9979 47.294 82.5818C45.4911 84.9174 44.1913 86.2043 41.5173 87.4513C40.0035 88.1572 38.0589 88.3667 36.1607 88.3383C38.7251 88.9579 41.4098 89.2874 44.1748 89.2874C44.2812 89.2874 44.3876 89.2862 44.4938 89.2853C44.6164 89.2864 44.7391 89.2874 44.862 89.2874C52.9844 89.2874 60.4149 86.7713 66.1343 82.607C60.0139 89.9427 50.6046 94.6409 40.0517 94.641C21.6068 94.641 6.65421 80.289 6.65416 62.585C6.65416 58.8386 7.32379 55.2424 8.55435 51.9006L12.2144 51.2073C11.7235 53.3686 11.4645 55.6131 11.4645 57.9155C11.4645 60.7922 11.8685 63.5784 12.6246 66.225C14.5295 75.6606 22.0318 83.4707 32.1234 87.0999C33.5159 86.9739 35.1398 86.8267 36.4142 86.7096C38.6163 86.5073 39.5079 86.3832 41.3301 85.5333C42.8449 84.8269 44.7477 82.9597 44.7541 82.9534C44.7527 82.9448 43.6322 76.1182 45.4465 70.6149C46.9391 66.0874 48.4179 63.5808 51.7218 60.1442C55.7039 56.0023 60.6427 54.0514 64.4025 52.6832C68.3936 51.231 70.9052 50.716 74.3892 48.3769C75.8395 47.4032 77.6037 45.2685 77.6093 45.2617Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M35.9882 60.4973L46.6178 60.9212C46.7814 60.9278 46.9195 61.004 47.0122 61.1161C47.0095 61.1202 47.0069 61.1245 47.0042 61.1286C45.4931 63.4611 44.6691 64.9235 43.5625 67.3576C42.6619 69.3386 41.7827 72.1687 41.4753 73.1925C41.3643 73.3404 41.1835 73.4238 40.9946 73.4067L30.3321 72.4417C29.8247 72.3957 29.5236 71.8521 29.754 71.3976L34.9805 61.089C35.1718 60.7117 35.5655 60.4805 35.9882 60.4973Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M33.3169 60.2678C33.7162 60.2789 33.966 60.7042 33.7813 61.0584L28.2373 71.6916C28.0684 72.0155 27.7205 72.2054 27.3567 72.1725L18.2235 71.346C17.8422 71.3114 17.6165 70.9024 17.7907 70.5614L23.0356 60.291C23.1305 60.1053 23.3237 59.9906 23.5322 59.9963L33.3169 60.2678Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M53.723 46.8565C53.9929 46.8503 54.1735 47.132 54.0554 47.3747L48.3716 59.0504C48.2463 59.3078 47.9805 59.4665 47.6945 59.4552L37.1667 59.0353C36.6419 59.0143 36.3147 58.4572 36.5522 57.9887L41.9142 47.4134C42.0043 47.2357 42.1849 47.122 42.3841 47.1173L53.723 46.8565Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M40.4344 47.1622C40.5708 47.1591 40.6611 47.3026 40.5992 47.4242L35.2027 58.0123C34.9151 58.5766 34.3252 58.922 33.6924 58.8968L24.2276 58.5193C24.0962 58.514 24.0144 58.3743 24.0742 58.2572L29.4178 47.794C29.5383 47.5581 29.7786 47.4072 30.0434 47.4011L40.4344 47.1622Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M69.1558 46.5016C69.6818 46.4895 70.0431 47.0267 69.8337 47.5094L69.7853 47.6208L69.4264 47.7983C69.4264 47.7983 65.4874 49.6205 60.8565 51.0107C56.9124 52.1947 54.7787 53.3358 51.6338 55.9416C51.4287 56.1115 51.2361 56.2718 51.0534 56.4259L55.0893 48.0986C55.4725 47.3079 56.2658 46.798 57.1442 46.7778L69.1558 46.5016Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M46.6134 33.8104C47.0349 33.7771 47.3298 34.2184 47.1379 34.595L41.7097 45.2455C41.5892 45.4817 41.3487 45.6329 41.0837 45.639L30.997 45.8712C30.7241 45.8774 30.5435 45.5898 30.6677 45.3467L35.6311 35.6279C35.9445 35.0144 36.5538 34.6074 37.2405 34.553L46.6134 33.8104Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M60.5935 32.7026C60.8716 32.6806 61.0682 32.9691 60.9461 33.2198L55.2012 45.0212C55.1126 45.2032 54.9297 45.3204 54.7273 45.3251L43.7376 45.578C43.329 45.5874 43.0581 45.1575 43.243 44.7929L48.7203 33.9896C48.8339 33.7656 49.0561 33.6169 49.3065 33.5971L60.5935 32.7026Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M75.9182 31.4886C76.3248 31.4564 76.6194 31.8688 76.4571 32.243L71.2186 44.3172C71.0507 44.7043 70.6731 44.9584 70.2513 44.9681L57.3377 45.265C56.9333 45.2743 56.6622 44.8526 56.8386 44.4885L62.4485 32.9132C62.5601 32.6829 62.7853 32.529 63.0403 32.5088L75.9182 31.4886Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M37.1087 20.2808C38.8473 20.2808 40.5371 20.4901 42.1542 20.8847C42.2115 20.8986 42.2687 20.9128 42.3258 20.9273C42.4927 20.9695 42.6587 21.0137 42.824 21.0598C42.9893 21.106 43.1538 21.1541 43.3175 21.2042C43.372 21.2208 43.4265 21.2378 43.4808 21.2549C43.5761 21.2848 43.671 21.3155 43.7657 21.3468C43.8331 21.369 43.9004 21.3914 43.9676 21.4144C44.0751 21.4511 44.1823 21.4888 44.289 21.5272C44.6788 21.6674 45.0631 21.8189 45.4419 21.9809C45.5302 22.0186 45.6182 22.0567 45.7058 22.0956C46.0639 22.2546 46.4168 22.4233 46.7642 22.6012C48.066 23.268 49.2898 24.0654 50.4184 24.9762C50.5051 25.0461 50.5911 25.1167 50.6767 25.188C51.4463 25.8293 52.1699 26.524 52.8416 27.2665C52.9162 27.349 52.9902 27.4321 53.0636 27.5158C53.4303 27.9341 53.7808 28.3671 54.1142 28.8135C54.1809 28.9028 54.2469 28.9927 54.3122 29.083C54.6387 29.5349 54.9478 30.0002 55.2386 30.4778L35.7671 32.0375C35.082 32.0924 34.4741 32.4981 34.1607 33.1096L22.1565 56.5325H22.156C22.0289 56.4062 21.9034 56.2783 21.7796 56.1488C21.1973 55.54 20.6509 54.8966 20.1438 54.222C19.4009 53.2337 18.7425 52.1783 18.179 51.0667C17.987 50.6879 17.806 50.3026 17.6365 49.9111C17.4287 49.4314 17.2381 48.9424 17.0656 48.4451C17.0133 48.2944 16.9626 48.1429 16.9136 47.9907C16.2548 45.9423 15.8988 43.7581 15.8988 41.4907C15.8988 33.1629 20.6983 25.956 27.6822 22.4854C27.9125 22.371 28.1451 22.2607 28.38 22.1544C30.1809 21.3402 32.1157 20.7702 34.1424 20.4866C34.3186 20.462 34.4956 20.4395 34.6731 20.4192C35.0283 20.3786 35.3862 20.3466 35.7465 20.3238C35.9267 20.3124 36.1075 20.3032 36.2889 20.2963C36.5608 20.286 36.8342 20.2808 37.1087 20.2808Z"
        fill="#FABC18"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M13.8037 44.8926C13.9939 46.2835 14.3038 47.6362 14.7228 48.9401L2.15967 51.4561L13.8037 44.8926Z"
        fill="#FABC18"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M13.8451 38.0764C13.6721 39.2356 13.5822 40.4218 13.5822 41.6291C13.5822 41.9013 13.5871 42.1724 13.5962 42.4424L0 40.2569L13.8451 38.0764Z"
        fill="#FABC18"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M15.8725 31.4137C15.2918 32.6383 14.8124 33.9202 14.4448 35.2487L3.00906 29.1339L15.8725 31.4137Z"
        fill="#FABC18"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M58.7173 30.7695C58.121 29.6043 57.4315 28.4948 56.659 27.4503L68.9803 24.9489L58.7173 30.7695Z"
        fill="#FABC18"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M19.7935 25.5677C18.8749 26.5772 18.0418 27.6658 17.3053 28.822L8.26194 19.4594L19.7935 25.5677Z"
        fill="#FABC18"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M56.1415 26.7759C55.2412 25.6447 54.2405 24.5971 53.1527 23.6466L64.5422 15.8858L56.1415 26.7759Z"
        fill="#FABC18"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M25.3027 21.0772C24.1587 21.755 23.0763 22.5258 22.0656 23.3788L16.5156 12.0127L25.3027 21.0772Z"
        fill="#FABC18"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M51.3537 22.2206C50.2095 21.3997 48.9899 20.6775 47.707 20.0664L56.2177 9.63812L51.3537 22.2206Z"
        fill="#FABC18"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M31.6354 18.4722C30.3118 18.8037 29.0321 19.2456 27.8065 19.7877L25.6748 7.06969L31.6354 18.4722Z"
        fill="#FABC18"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M45.1641 19.0308C43.9003 18.5997 42.5888 18.2718 41.2396 18.0567L46.4462 6.26131L45.1641 19.0308Z"
        fill="#FABC18"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M38.4413 17.7781C38.1137 17.7647 37.7844 17.7578 37.4535 17.7578C36.441 17.7578 35.4432 17.821 34.4638 17.9434L36.0771 5.3584L38.4413 17.7781Z"
        fill="#FABC18"
        className={cn(
          `fill-accent-300 dark:fill-accent-300 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M104.144 22.5293C107.738 22.5293 110.157 23.5688 111.522 25.2677C112.898 26.9667 112.95 27.0225 112.95 27.0225L108.936 30.2801C107.601 28.2062 106.578 27.488 104.977 27.4694C103.537 27.4694 102.422 27.8943 101.633 28.7438C100.854 29.5933 99.7338 30.5724 99.7338 33.9924C99.7338 36.9491 100.486 38.6133 101.264 39.5952C102.054 40.566 103.184 41.0516 104.656 41.0516C106.021 41.0516 107.036 40.7162 107.644 40.1646C108.252 39.6129 108.106 39.0117 108.192 37.5885L108.208 37.3497H104.907C104.509 37.3497 104.186 37.0269 104.186 36.6287V33.2722C104.186 32.8717 104.512 32.5479 104.913 32.5511L113.642 32.6219L113.602 44.4761L110.471 45.6049L109.735 43.5843C108.758 45.1366 105.975 46.0599 103.942 45.9559C100.337 45.9559 97.5684 44.23 96.1925 42.2883C94.8272 40.3466 94.1445 37.5279 94.1445 33.832C94.1445 30.07 95.2736 28.0256 96.6815 26.139C98.1001 24.2525 100.304 22.5293 104.144 22.5293Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M125.407 22.648C127.532 22.648 130.149 24.2875 130.858 25.6878C131.575 27.088 131.912 27.7197 131.912 29.6987C131.912 31.6428 131.823 32.81 130.779 34.6111C129.992 35.5688 129.199 36.3493 128.087 36.6463L132.757 45.7009C132.819 45.8209 132.732 45.9638 132.597 45.9638H126.763L122.93 37.7231L121.223 37.6694V45.2428C121.223 45.641 120.901 45.9638 120.502 45.9638H116.304C115.906 45.9638 115.583 45.641 115.583 45.2428V22.8942C115.583 22.6934 115.747 22.5313 115.948 22.5337L125.407 22.648ZM121.261 32.7429L124.486 32.7561C125.67 32.7561 126.195 31.1321 126.195 30.1867C126.195 29.2412 125.413 27.6772 124.278 27.5752L121.261 27.5653V32.7429Z"
        fillRule="evenodd"
        clipRule="evenodd"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M162.048 26.7957C162.048 27.1939 161.725 27.5168 161.327 27.5168H154.018V31.575H160.214C160.613 31.575 160.936 31.8978 160.936 32.296V35.7743C160.936 36.1726 160.613 36.4954 160.214 36.4954H154.012V40.9075H161.327C161.725 40.9075 162.048 41.2304 162.048 41.6286V45.2428C162.048 45.641 161.725 45.9638 161.327 45.9638H149.082C148.683 45.9638 148.361 45.641 148.361 45.2428V23.2504C148.361 22.8521 148.683 22.5293 149.082 22.5293H161.327C161.725 22.5293 162.048 22.8521 162.048 23.2504V26.7957Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M146.885 26.7957C146.885 27.1939 146.563 27.5168 146.164 27.5168H138.856V31.575H145.052C145.45 31.575 145.773 31.8978 145.773 32.296V35.7743C145.773 36.1726 145.45 36.4954 145.052 36.4954H138.849V40.9075H146.164C146.563 40.9075 146.885 41.2304 146.885 41.6286V45.2428C146.885 45.641 146.563 45.9638 146.164 45.9638H133.919C133.521 45.9638 133.198 45.641 133.198 45.2428V23.2504C133.198 22.8521 133.521 22.5293 133.919 22.5293H146.164C146.563 22.5293 146.885 22.8521 146.885 23.2504V26.7957Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M177.851 40.7889L175.04 41.4191L175.076 23.2618C175.076 22.8649 175.398 22.5432 175.795 22.5421L179.645 22.5313C180.044 22.5302 180.368 22.8534 180.368 23.2524V45.1651C180.368 45.5629 180.046 45.8856 179.648 45.8861L175.773 45.8915C175.504 45.8919 175.258 45.7433 175.133 45.5058L165.91 27.95L168.794 26.7775V45.2428C168.794 45.641 168.472 45.9638 168.073 45.9638H164.244C163.846 45.9638 163.523 45.641 163.523 45.2428V23.3214C163.523 22.9262 163.841 22.6046 164.237 22.6004L168.179 22.5586C168.454 22.5556 168.706 22.709 168.83 22.9541L177.851 40.7889Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M196.294 41.8654L194.689 41.8658L199.026 22.8102C199.063 22.6461 199.209 22.5297 199.377 22.5297L204.505 22.5293C204.742 22.5293 204.915 22.7546 204.853 22.9838L198.656 45.9508L192.404 45.9638L186.024 22.9863C185.961 22.7566 186.133 22.5293 186.372 22.5293H191.731C191.9 22.5293 192.046 22.6469 192.083 22.812L196.294 41.8654Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M213.783 22.5293C217.399 22.5293 219.58 23.7662 221.021 25.7461C222.461 27.726 223.528 30.3977 223.528 34.2551C223.528 38.1125 222.519 40.7607 221.079 42.7406C219.638 44.7091 217.399 45.9638 213.783 45.9638C210.187 45.9638 207.9 44.7911 206.45 42.8226C205.009 40.8427 204.052 38.1125 204.052 34.2551C204.052 30.3863 205.121 27.8113 206.562 25.8428C208.002 23.8629 210.176 22.5293 213.783 22.5293ZM213.783 27.6401C212.403 27.6401 212.093 27.8936 211.246 28.7697C210.41 29.6345 209.758 30.8073 209.758 34.2551C209.758 37.6459 210.342 38.9914 211.178 39.8903C212.025 40.7778 212.403 41.1326 213.783 41.1326C215.173 41.1326 215.723 40.7038 216.569 39.8162C217.271 38.83 217.697 37.6554 217.697 34.2645C217.697 30.8169 217.229 29.6996 216.383 28.8348C215.537 27.9586 215.173 27.6401 213.783 27.6401Z"
        fillRule="evenodd"
        clipRule="evenodd"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M230.856 40.9403H237.702C238.1 40.9403 238.423 41.2631 238.423 41.6613V45.2428C238.423 45.641 238.1 45.9638 237.702 45.9638H225.925C225.527 45.9638 225.204 45.641 225.204 45.2428V23.2504C225.204 22.8521 225.527 22.5293 225.925 22.5293H230.135C230.533 22.5293 230.856 22.8521 230.856 23.2504V40.9403Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M252.833 26.8963C252.833 27.2945 252.51 27.6174 252.112 27.6174H247.536V45.423C247.536 45.7217 247.293 45.9638 246.995 45.9638H242.512C242.213 45.9638 241.971 45.7217 241.971 45.423V27.6238H237.273C236.875 27.6238 236.552 27.301 236.552 26.9028V23.2504C236.552 22.8521 236.875 22.5293 237.273 22.5293H252.112C252.51 22.5293 252.833 22.8521 252.833 23.2504V26.8963Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M340.615 22.5293C344.164 22.5293 346.551 23.5688 347.899 25.2677C349.258 26.9667 349.31 27.0225 349.31 27.0225L345.346 30.2801C344.028 28.2062 343.018 27.488 341.437 27.4694C340.015 27.4694 338.915 27.8943 338.135 28.7438C337.367 29.5933 336.26 30.5724 336.26 33.9924C336.26 36.9491 337.003 38.6133 337.772 39.5952C338.551 40.566 339.667 41.0516 341.12 41.0516C342.468 41.0516 343.47 40.7162 344.07 40.1646C344.671 39.6129 344.527 39.0117 344.611 37.5885L344.627 37.3497H341.377C340.979 37.3497 340.656 37.0269 340.656 36.6287V33.2723C340.656 32.8717 340.983 32.5479 341.383 32.5512L349.993 32.6219L349.954 44.4761L346.862 45.6049L346.135 43.5843C345.171 45.1366 342.422 46.0599 340.415 45.9559C336.856 45.9559 334.122 44.23 332.764 42.2883C331.416 40.3466 330.742 37.5279 330.742 33.832C330.742 30.07 331.856 28.0256 333.247 26.139C334.647 24.2525 336.823 22.5293 340.615 22.5293Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M323.085 22.648C325.274 22.648 327.972 24.2875 328.702 25.6878C329.441 27.088 329.789 27.7197 329.789 29.6987C329.789 31.6428 329.697 32.81 328.621 34.6111C327.81 35.5688 326.992 36.3493 325.847 36.6463L330.658 45.699C330.722 45.819 330.635 45.9638 330.499 45.9638H324.482L320.531 37.7231L318.773 37.6694V45.2428C318.773 45.641 318.45 45.9638 318.051 45.9638H313.681C313.283 45.9638 312.96 45.641 312.96 45.2428V22.8941C312.96 22.6933 313.124 22.5312 313.325 22.5336L323.085 22.648ZM318.811 32.7429L322.135 32.7561C323.355 32.7561 323.897 31.1321 323.897 30.1867C323.897 29.2412 323.091 27.6772 321.92 27.5752L318.811 27.5653V32.7429Z"
        fillRule="evenodd"
        clipRule="evenodd"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M273.855 26.7957C273.855 27.1939 273.533 27.5168 273.134 27.5168H265.518V31.575H271.979C272.377 31.575 272.7 31.8978 272.7 32.296V35.7743C272.7 36.1726 272.377 36.4954 271.979 36.4954H265.511V40.9075H273.134C273.533 40.9075 273.855 41.2304 273.855 41.6286V45.2428C273.855 45.641 273.533 45.9638 273.134 45.9638H260.365C259.966 45.9638 259.644 45.641 259.644 45.2428V23.2504C259.644 22.8521 259.966 22.5293 260.365 22.5293H273.134C273.533 22.5293 273.855 22.8521 273.855 23.2504V26.7957Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M310.72 26.7957C310.72 27.1939 310.397 27.5168 309.999 27.5168H302.382V31.575H308.844C309.242 31.575 309.565 31.8978 309.565 32.296V35.7743C309.565 36.1726 309.242 36.4954 308.844 36.4954H302.376V40.9075H309.999C310.397 40.9075 310.72 41.2304 310.72 41.6286V45.2428C310.72 45.641 310.397 45.9638 309.999 45.9638H297.229C296.831 45.9638 296.508 45.641 296.508 45.2428V23.2504C296.508 22.8521 296.831 22.5293 297.229 22.5293H309.999C310.397 22.5293 310.72 22.8521 310.72 23.2504V26.7957Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M291.387 40.7889L288.365 41.4191L288.404 23.2618C288.405 22.8649 288.726 22.5433 289.123 22.5423L293.371 22.5312C293.77 22.5301 294.094 22.8533 294.094 23.2522V45.165C294.094 45.5629 293.771 45.8856 293.373 45.8861L289.105 45.8916C288.845 45.8919 288.605 45.7518 288.477 45.5251L278.55 27.95L281.651 26.7775V45.2428C281.651 45.641 281.328 45.9638 280.93 45.9638H276.705C276.306 45.9638 275.983 45.641 275.983 45.2428V23.322C275.983 22.9265 276.302 22.6048 276.697 22.6009L281.038 22.5581C281.305 22.5554 281.551 22.7003 281.678 22.9346L291.387 40.7889Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M370.6 22.5293C370.881 22.5293 371.062 22.8268 370.934 23.0768L363.801 36.9445V45.2126C363.801 45.6275 363.464 45.9638 363.049 45.9638H358.727C358.312 45.9638 357.975 45.6275 357.975 45.2126V37.2809L350.531 23.0795C350.4 22.8294 350.581 22.5295 350.864 22.5295L356.731 22.5293C356.88 22.5293 357.016 22.6181 357.075 22.7552L360.856 31.4531L364.719 22.7525C364.779 22.6168 364.914 22.5293 365.062 22.5293H370.6Z"
        className={cn(
          `fill-secondary-600 dark:fill-secondary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M176.376 61.5153C176.695 61.5154 176.964 61.5986 177.183 61.7652C177.404 61.929 177.571 62.1598 177.683 62.4575C177.797 62.7552 177.855 63.1023 177.855 63.4983C177.855 63.8997 177.797 64.2438 177.683 64.5306C177.568 64.8173 177.4 65.0373 177.179 65.1902C176.957 65.3431 176.69 65.4196 176.376 65.4196C176.051 65.4196 175.776 65.3405 175.552 65.1821C175.331 65.021 175.163 64.7969 175.048 64.5102C174.936 64.2207 174.88 63.8833 174.88 63.4983C174.88 63.1187 174.936 62.7798 175.048 62.4822C175.16 62.1817 175.327 61.9455 175.548 61.7734C175.769 61.6014 176.045 61.5153 176.376 61.5153Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M132.249 64.416C132.249 64.648 132.188 64.8625 132.068 65.059C131.951 65.2557 131.783 65.4142 131.564 65.5344C131.346 65.6518 131.088 65.7106 130.79 65.7106C130.481 65.7106 130.227 65.6409 130.028 65.5016C129.829 65.3623 129.729 65.1561 129.729 64.883C129.729 64.6919 129.779 64.5361 129.88 64.416C129.981 64.2931 130.12 64.1975 130.294 64.1292C130.469 64.0609 130.667 64.0117 130.888 63.9817C130.987 63.968 131.103 63.9515 131.237 63.9324C131.37 63.9133 131.506 63.8915 131.642 63.8669C131.779 63.8423 131.902 63.8136 132.011 63.7808C132.123 63.7481 132.202 63.7125 132.249 63.6743V64.416Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M331.082 64.416C331.082 64.648 331.021 64.8625 330.901 65.059C330.784 65.2557 330.616 65.4142 330.397 65.5344C330.179 65.6518 329.921 65.7106 329.623 65.7106C329.314 65.7106 329.06 65.6409 328.861 65.5016C328.662 65.3623 328.562 65.1561 328.562 64.883C328.562 64.6919 328.612 64.5361 328.713 64.416C328.815 64.2931 328.953 64.1975 329.127 64.1292C329.302 64.0609 329.5 64.0117 329.721 63.9817C329.82 63.968 329.936 63.9515 330.07 63.9324C330.203 63.9133 330.339 63.8915 330.475 63.8669C330.612 63.8423 330.735 63.8136 330.844 63.7808C330.956 63.7481 331.035 63.7125 331.082 63.6743V64.416Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M366.921 64.416C366.921 64.648 366.861 64.8625 366.74 65.059C366.623 65.2557 366.455 65.4142 366.236 65.5344C366.018 65.6518 365.76 65.7106 365.462 65.7106C365.154 65.7106 364.899 65.6409 364.7 65.5016C364.501 65.3623 364.401 65.1561 364.401 64.883C364.401 64.6919 364.452 64.5361 364.553 64.416C364.654 64.2931 364.792 64.1975 364.966 64.1292C365.141 64.0609 365.339 64.0117 365.56 63.9817C365.659 63.968 365.775 63.9515 365.909 63.9324C366.043 63.9133 366.178 63.8915 366.314 63.8669C366.451 63.8423 366.574 63.8136 366.683 63.7808C366.795 63.7481 366.874 63.7125 366.921 63.6743V64.416Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M165.201 61.4537C165.485 61.4537 165.734 61.518 165.947 61.6463C166.163 61.7747 166.331 61.9509 166.451 62.1748C166.571 62.396 166.633 62.6488 166.635 62.9328H163.676C163.691 62.6863 163.754 62.4581 163.866 62.2486C163.994 62.011 164.173 61.8198 164.402 61.675C164.632 61.5275 164.898 61.4537 165.201 61.4537Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M280.404 61.4743C280.738 61.4743 281.016 61.5671 281.24 61.7528C281.464 61.9385 281.631 62.1885 281.74 62.5026C281.852 62.8139 281.908 63.1623 281.908 63.5474C281.908 63.9297 281.852 64.2766 281.74 64.588C281.631 64.8993 281.464 65.148 281.24 65.3337C281.016 65.5166 280.738 65.6081 280.404 65.6081C280.063 65.6081 279.779 65.5166 279.552 65.3337C279.328 65.148 279.16 64.8993 279.048 64.588C278.939 64.2766 278.884 63.9297 278.884 63.5474C278.884 63.1623 278.939 62.8139 279.048 62.5026C279.16 62.1885 279.328 61.9385 279.552 61.7528C279.779 61.5671 280.063 61.4743 280.404 61.4743Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M301.313 61.4537C301.597 61.4537 301.846 61.518 302.059 61.6463C302.275 61.7747 302.443 61.9509 302.563 62.1748C302.683 62.396 302.744 62.6488 302.747 62.9328H299.788C299.802 62.6863 299.865 62.4581 299.977 62.2486C300.106 62.011 300.285 61.8198 300.514 61.675C300.744 61.5275 301.01 61.4537 301.313 61.4537Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M341.095 61.4537C341.38 61.4537 341.628 61.518 341.841 61.6463C342.057 61.7747 342.225 61.9509 342.345 62.1748C342.465 62.396 342.527 62.6488 342.529 62.9328H339.571C339.585 62.6863 339.648 62.4581 339.76 62.2486C339.888 62.011 340.067 61.8198 340.297 61.675C340.526 61.5275 340.792 61.4537 341.095 61.4537Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M359.156 61.4537C359.44 61.4537 359.689 61.518 359.902 61.6463C360.117 61.7747 360.285 61.9509 360.406 62.1748C360.526 62.396 360.587 62.6488 360.59 62.9328H357.631C357.645 62.6863 357.708 62.4581 357.82 62.2486C357.949 62.011 358.128 61.8198 358.357 61.675C358.586 61.5275 358.853 61.4537 359.156 61.4537Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M375.628 61.4537C375.912 61.4537 376.16 61.518 376.373 61.6463C376.589 61.7747 376.757 61.9509 376.877 62.1748C376.997 62.396 377.059 62.6488 377.062 62.9328H374.103C374.117 62.6863 374.18 62.4581 374.292 62.2486C374.42 62.011 374.599 61.8198 374.829 61.675C375.058 61.5275 375.324 61.4537 375.628 61.4537Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M308.173 61.5153C308.492 61.5154 308.761 61.5986 308.979 61.7652C309.201 61.9318 309.367 62.1654 309.479 62.4658C309.594 62.7662 309.651 63.1199 309.651 63.5268C309.651 63.9337 309.594 64.2904 309.479 64.5962C309.365 64.9021 309.197 65.141 308.975 65.3131C308.754 65.4824 308.487 65.5671 308.173 65.5671C307.848 65.5671 307.573 65.4797 307.349 65.305C307.128 65.1275 306.96 64.8857 306.845 64.5799C306.733 64.2713 306.677 63.9201 306.677 63.5268C306.677 63.1363 306.733 62.7893 306.845 62.4862C306.957 62.1831 307.124 61.9455 307.345 61.7734C307.566 61.6014 307.842 61.5153 308.173 61.5153Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M110.098 59.5528C110.478 59.5528 110.788 59.6171 111.028 59.7454C111.271 59.8711 111.45 60.0472 111.565 60.2739C111.683 60.5006 111.741 60.7628 111.741 61.0605C111.741 61.3581 111.683 61.6218 111.565 61.8512C111.45 62.0806 111.273 62.2609 111.032 62.392C110.792 62.5231 110.483 62.5887 110.106 62.5887H108.705V59.5528H110.098Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M193.325 59.5528C193.704 59.5528 194.014 59.6171 194.255 59.7454C194.498 59.8711 194.677 60.0472 194.792 60.2739C194.909 60.5006 194.968 60.7628 194.968 61.0605C194.968 61.3581 194.909 61.6218 194.792 61.8512C194.677 62.0806 194.499 62.2609 194.259 62.392C194.019 62.5231 193.71 62.5887 193.333 62.5887H191.932V59.5528H193.325Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M235.251 59.5979C235.819 59.5979 236.294 59.7044 236.677 59.9174C237.062 60.1277 237.353 60.446 237.549 60.8721C237.746 61.2954 237.844 61.828 237.844 62.4698C237.844 63.1117 237.746 63.6471 237.549 64.0759C237.353 64.5019 237.059 64.8229 236.668 65.0386C236.278 65.2517 235.79 65.3581 235.206 65.3581H233.956V59.5979H235.251Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M254.136 60.0035L255.271 63.3835H252.937L254.07 60.0035H254.136Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M350.948 59.5979C351.516 59.5979 351.991 59.7044 352.373 59.9174C352.758 60.1277 353.049 60.446 353.246 60.8721C353.443 61.2954 353.541 61.828 353.541 62.4698C353.541 63.1117 353.443 63.6471 353.246 64.0759C353.049 64.5019 352.756 64.8229 352.365 65.0386C351.975 65.2517 351.487 65.3581 350.903 65.3581H349.653V59.5979H350.948Z"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
      <path
        d="M395.493 50C397.982 50 400 52.0177 400 54.5066V71.9283C400 74.4172 397.982 76.4349 395.493 76.435H98.6512C96.1622 76.435 94.1445 74.4173 94.1445 71.9283V54.5066C94.1445 52.0177 96.1622 50 98.6512 50H395.493ZM175.966 60.2986C175.483 60.2986 175.044 60.4227 174.651 60.6712C174.258 60.9171 173.945 61.2791 173.713 61.7571C173.483 62.2323 173.368 62.8154 173.368 63.5064C173.368 64.1919 173.483 64.7628 173.713 65.2189C173.945 65.6723 174.256 66.0137 174.647 66.2431C175.04 66.4698 175.479 66.5832 175.962 66.5832C176.322 66.5832 176.622 66.5286 176.859 66.4193C177.099 66.3101 177.292 66.1748 177.437 66.0137C177.584 65.8526 177.696 65.6956 177.773 65.5426H177.847V66.7348C177.847 67.1991 177.709 67.5324 177.433 67.7345C177.157 67.9393 176.809 68.0417 176.388 68.0417C176.09 68.0417 175.843 68.0008 175.646 67.9188C175.453 67.8396 175.298 67.7386 175.183 67.6157C175.069 67.4955 174.981 67.3738 174.921 67.2509L173.586 67.5747C173.676 67.8669 173.837 68.1332 174.069 68.3735C174.301 68.6139 174.609 68.8051 174.991 68.9471C175.373 69.0918 175.831 69.1643 176.363 69.1643C176.929 69.1643 177.434 69.0768 177.879 68.902C178.324 68.7272 178.676 68.4637 178.932 68.1114C179.189 67.7591 179.317 67.3138 179.317 66.7758V60.3804H177.855V61.421H177.773C177.699 61.2681 177.591 61.1056 177.449 60.9335C177.307 60.7587 177.116 60.6098 176.876 60.4869C176.638 60.3613 176.335 60.2986 175.966 60.2986ZM180.337 60.3804L182.619 66.8045L182.492 67.1444C182.402 67.382 182.292 67.5514 182.161 67.6525C182.032 67.7562 181.883 67.8096 181.714 67.8123C181.545 67.8151 181.352 67.785 181.136 67.7222L180.792 68.8775C180.893 68.9185 181.029 68.954 181.198 68.9841C181.37 69.0168 181.557 69.0332 181.759 69.0332C182.147 69.0332 182.48 68.9689 182.759 68.8406C183.04 68.715 183.278 68.532 183.472 68.2917C183.666 68.0541 183.821 67.7686 183.939 67.4354L186.458 60.3804H184.881L183.427 65.1328H183.361L181.911 60.3804H180.337ZM383.939 58.0452C384.218 58.4057 384.468 58.87 384.689 59.4381C384.913 60.0061 385.089 60.6221 385.218 61.2858C385.349 61.9495 385.414 62.6051 385.414 63.2523C385.414 63.7357 385.376 64.2274 385.299 64.7272C385.226 65.227 385.122 65.7106 384.988 66.1776C384.857 66.6446 384.701 67.0736 384.521 67.4641C384.344 67.8546 384.15 68.1852 383.939 68.4556H385.336C385.874 67.7263 386.279 66.9328 386.549 66.0752C386.822 65.2148 386.959 64.2738 386.959 63.2523C386.959 62.2281 386.822 61.2871 386.549 60.4295C386.279 59.5692 385.874 58.7745 385.336 58.0452H383.939ZM248.141 57.2708C247.603 58.0001 247.197 58.795 246.924 59.6553C246.654 60.5129 246.518 61.4539 246.518 62.4781C246.518 63.4996 246.654 64.4406 246.924 65.3009C247.197 66.1585 247.603 66.952 248.141 67.6812H249.538C249.259 67.3207 249.008 66.8577 248.784 66.2924C248.563 65.7243 248.387 65.1083 248.256 64.4447C248.127 63.781 248.063 63.1254 248.063 62.4781C248.063 61.992 248.1 61.4988 248.174 60.999C248.25 60.4992 248.354 60.0171 248.485 59.5528C248.619 59.0858 248.776 58.6569 248.956 58.2663C249.136 57.8731 249.33 57.5412 249.538 57.2708H248.141ZM131.171 60.2986C130.731 60.2986 130.33 60.3641 129.967 60.4952C129.603 60.6236 129.296 60.8174 129.045 61.0768C128.794 61.3336 128.613 61.6532 128.504 62.0355L129.889 62.2322C129.962 62.0165 130.104 61.8294 130.315 61.671C130.528 61.5126 130.816 61.4333 131.179 61.4333C131.523 61.4333 131.787 61.518 131.97 61.6873C132.153 61.8567 132.244 62.0957 132.244 62.4044V62.4288C132.244 62.5708 132.191 62.676 132.085 62.7443C131.981 62.8098 131.814 62.859 131.585 62.8918C131.355 62.9219 131.056 62.956 130.688 62.9943C130.382 63.027 130.085 63.0804 129.799 63.1541C129.515 63.2251 129.259 63.3303 129.032 63.4696C128.806 63.6089 128.627 63.7946 128.496 64.0267C128.365 64.2589 128.299 64.5525 128.299 64.9075C128.299 65.3199 128.391 65.6669 128.574 65.9482C128.759 66.2295 129.011 66.4425 129.327 66.5873C129.647 66.7293 130.006 66.8003 130.405 66.8003C130.733 66.8003 131.018 66.7552 131.261 66.6651C131.507 66.5722 131.71 66.4507 131.872 66.3005C132.035 66.1476 132.162 65.9836 132.253 65.8088H132.302V66.6733H133.727V62.4617C133.727 62.0439 133.651 61.6955 133.498 61.4169C133.348 61.1384 133.148 60.9185 132.9 60.7573C132.651 60.5935 132.377 60.4761 132.076 60.4051C131.776 60.3341 131.474 60.2986 131.171 60.2986ZM318.617 58.1681C318.029 58.1681 317.504 58.2718 317.039 58.4794C316.575 58.6842 316.208 58.9724 315.937 59.3439C315.67 59.7153 315.536 60.1482 315.536 60.6425C315.536 61.2434 315.735 61.7256 316.134 62.0889C316.535 62.4494 317.082 62.7183 317.773 62.8959L318.727 63.1418C319.028 63.2183 319.29 63.3056 319.514 63.4039C319.74 63.4995 319.917 63.6197 320.042 63.7644C320.168 63.9065 320.232 64.0868 320.235 64.3052C320.232 64.5455 320.16 64.7559 320.018 64.9362C319.876 65.1137 319.679 65.253 319.428 65.3541C319.179 65.4524 318.89 65.5016 318.559 65.5016C318.242 65.5016 317.956 65.4537 317.699 65.3581C317.445 65.2626 317.239 65.1177 317.08 64.9238C316.922 64.73 316.832 64.4869 316.81 64.1947H315.314C315.336 64.7518 315.481 65.2243 315.749 65.6122C316.019 66 316.393 66.295 316.871 66.4971C317.352 66.6992 317.919 66.8003 318.572 66.8003C319.243 66.8003 319.816 66.6966 320.288 66.489C320.763 66.2787 321.127 65.9878 321.378 65.6164C321.629 65.2422 321.755 64.8092 321.755 64.3176C321.755 63.9544 321.687 63.6375 321.55 63.3671C321.413 63.0968 321.228 62.8659 320.993 62.6748C320.761 62.4836 320.497 62.3251 320.202 62.1994C319.91 62.0738 319.605 61.9741 319.288 61.9003L318.502 61.7037C318.33 61.6627 318.159 61.6122 317.99 61.5521C317.82 61.4921 317.666 61.4182 317.527 61.3309C317.388 61.2407 317.277 61.1314 317.195 61.0031C317.116 60.8747 317.076 60.7231 317.076 60.5484C317.079 60.3381 317.14 60.151 317.26 59.9871C317.381 59.8233 317.554 59.6935 317.781 59.5979C318.008 59.5023 318.279 59.4544 318.596 59.4544C319.047 59.4544 319.413 59.5542 319.694 59.7535C319.978 59.9529 320.139 60.2316 320.178 60.5894H321.64C321.632 60.1169 321.5 59.6989 321.243 59.3356C320.986 58.9696 320.632 58.6842 320.182 58.4794C319.734 58.2718 319.212 58.1681 318.617 58.1681ZM330.004 60.2986C329.564 60.2986 329.163 60.3641 328.8 60.4952C328.436 60.6236 328.129 60.8174 327.878 61.0768C327.627 61.3336 327.446 61.6532 327.337 62.0355L328.722 62.2322C328.795 62.0165 328.938 61.8294 329.148 61.671C329.361 61.5126 329.649 61.4333 330.012 61.4333C330.356 61.4333 330.62 61.518 330.803 61.6873C330.986 61.8567 331.078 62.0957 331.078 62.4044V62.4288C331.077 62.5708 331.024 62.676 330.918 62.7443C330.814 62.8098 330.647 62.859 330.418 62.8918C330.188 62.9219 329.889 62.956 329.521 62.9943C329.215 63.027 328.918 63.0804 328.632 63.1541C328.348 63.2251 328.092 63.3303 327.865 63.4696C327.639 63.6089 327.46 63.7946 327.329 64.0267C327.198 64.2589 327.132 64.5525 327.132 64.9075C327.132 65.3199 327.224 65.6669 327.407 65.9482C327.592 66.2295 327.844 66.4425 328.161 66.5873C328.48 66.7293 328.839 66.8003 329.238 66.8003C329.566 66.8003 329.851 66.7552 330.094 66.6651C330.34 66.5722 330.544 66.4507 330.705 66.3005C330.869 66.1476 330.995 65.9836 331.086 65.8088H331.135V66.6733H332.56V62.4617C332.56 62.0439 332.484 61.6955 332.331 61.4169C332.181 61.1384 331.981 60.9185 331.733 60.7573C331.484 60.5935 331.21 60.4761 330.91 60.4051C330.609 60.334 330.307 60.2986 330.004 60.2986ZM365.843 60.2986C365.403 60.2986 365.002 60.3641 364.639 60.4952C364.275 60.6236 363.968 60.8174 363.717 61.0768C363.466 61.3336 363.285 61.6532 363.176 62.0355L364.561 62.2322C364.635 62.0165 364.777 61.8294 364.987 61.671C365.2 61.5126 365.488 61.4333 365.851 61.4333C366.195 61.4333 366.459 61.518 366.642 61.6873C366.825 61.8567 366.917 62.0957 366.917 62.4044V62.4288C366.917 62.5708 366.863 62.676 366.757 62.7443C366.653 62.8098 366.486 62.859 366.257 62.8918C366.028 62.9219 365.728 62.956 365.36 62.9943C365.054 63.027 364.757 63.0804 364.471 63.1541C364.187 63.2251 363.931 63.3303 363.705 63.4696C363.478 63.6089 363.299 63.7946 363.168 64.0267C363.037 64.2589 362.971 64.5525 362.971 64.9075C362.971 65.3199 363.063 65.6669 363.246 65.9482C363.431 66.2295 363.683 66.4425 364 66.5873C364.319 66.7293 364.678 66.8003 365.077 66.8003C365.405 66.8003 365.69 66.7552 365.933 66.6651C366.179 66.5722 366.383 66.4507 366.544 66.3005C366.708 66.1476 366.835 65.9836 366.925 65.8088H366.974V66.6733H368.4V62.4617C368.4 62.0439 368.323 61.6955 368.17 61.4169C368.02 61.1384 367.821 60.9185 367.572 60.7573C367.323 60.5935 367.049 60.4761 366.749 60.4051C366.448 60.334 366.146 60.2986 365.843 60.2986ZM165.181 60.2986C164.58 60.2986 164.057 60.4364 163.612 60.7123C163.166 60.9854 162.82 61.3678 162.571 61.8593C162.325 62.3482 162.202 62.9165 162.202 63.5638C162.202 64.2219 162.325 64.7942 162.571 65.2803C162.817 65.7637 163.168 66.138 163.624 66.4029C164.083 66.6651 164.628 66.7962 165.259 66.7962C165.748 66.7962 166.182 66.7224 166.562 66.5749C166.941 66.4247 167.253 66.2144 167.496 65.944C167.741 65.6709 167.908 65.3514 167.995 64.9855L166.611 64.8297C166.545 65.0072 166.448 65.1561 166.32 65.2763C166.191 65.3964 166.04 65.4879 165.865 65.5507C165.69 65.6108 165.495 65.6409 165.279 65.6409C164.957 65.6409 164.675 65.5727 164.435 65.4361C164.195 65.2969 164.008 65.0974 163.874 64.8379C163.745 64.5846 163.678 64.2826 163.674 63.9324H168.057V63.4777C168.057 62.926 167.98 62.4507 167.827 62.0519C167.674 61.6505 167.464 61.3199 167.196 61.0605C166.932 60.801 166.626 60.6098 166.279 60.4869C165.935 60.3613 165.569 60.2986 165.181 60.2986ZM280.396 60.2986C279.782 60.2986 279.249 60.4338 278.798 60.7042C278.348 60.9745 277.998 61.3541 277.75 61.843C277.504 62.3318 277.381 62.9014 277.381 63.5514C277.381 64.2014 277.504 64.7697 277.75 65.2559C277.998 65.742 278.348 66.1202 278.798 66.3906C279.249 66.661 279.782 66.7962 280.396 66.7962C281.011 66.7962 281.543 66.661 281.994 66.3906C282.445 66.1203 282.793 65.7419 283.039 65.2559C283.287 64.7697 283.411 64.2014 283.412 63.5514C283.412 62.9014 283.287 62.3318 283.039 61.843C282.793 61.3541 282.445 60.9745 281.994 60.7042C281.543 60.4338 281.011 60.2986 280.396 60.2986ZM294.694 60.2986C294.192 60.2986 293.748 60.3776 293.363 60.536C292.981 60.6917 292.682 60.9131 292.466 61.1999C292.253 61.4839 292.148 61.8199 292.15 62.2077C292.148 62.6665 292.291 63.0461 292.581 63.3465C292.87 63.6442 293.317 63.856 293.92 63.9817L294.994 64.207C295.283 64.2698 295.496 64.36 295.633 64.4774C295.772 64.5948 295.842 64.7437 295.842 64.9238C295.842 65.1368 295.734 65.3159 295.518 65.4606C295.305 65.6053 295.022 65.6778 294.67 65.6778C294.329 65.6778 294.051 65.6053 293.838 65.4606C293.625 65.3159 293.486 65.1013 293.42 64.8173L291.974 64.9568C292.064 65.5357 292.344 65.9878 292.814 66.3128C293.284 66.6351 293.904 66.7962 294.674 66.7962C295.198 66.7962 295.663 66.7115 296.067 66.5422C296.471 66.3729 296.787 66.1379 297.013 65.8375C297.243 65.5344 297.359 65.1846 297.362 64.7886C297.359 64.338 297.211 63.9735 296.919 63.6949C296.63 63.4163 296.187 63.2128 295.592 63.0844L294.518 62.855C294.199 62.7813 293.969 62.687 293.83 62.5723C293.694 62.4576 293.627 62.3086 293.629 62.1257C293.627 61.9127 293.729 61.7393 293.937 61.6055C294.147 61.4716 294.406 61.4046 294.715 61.4046C294.944 61.4046 295.138 61.4416 295.297 61.5153C295.455 61.5891 295.581 61.686 295.674 61.8062C295.769 61.9263 295.836 62.0548 295.874 62.1913L297.226 62.0438C297.125 61.5085 296.862 61.0837 296.436 60.7696C296.012 60.4555 295.432 60.2986 294.694 60.2986ZM301.293 60.2986C300.692 60.2986 300.169 60.4364 299.724 60.7123C299.278 60.9854 298.931 61.3677 298.683 61.8593C298.437 62.3482 298.314 62.9165 298.314 63.5638C298.314 64.2219 298.437 64.7942 298.683 65.2803C298.929 65.7637 299.28 66.138 299.736 66.4029C300.195 66.6651 300.74 66.7962 301.37 66.7962C301.859 66.7962 302.294 66.7224 302.673 66.5749C303.053 66.4247 303.364 66.2144 303.607 65.944C303.853 65.6709 304.02 65.3514 304.107 64.9855L302.722 64.8297C302.657 65.0072 302.56 65.1561 302.432 65.2763C302.303 65.3964 302.152 65.4879 301.977 65.5507C301.802 65.6108 301.607 65.6409 301.391 65.6409C301.069 65.6409 300.787 65.5727 300.547 65.4361C300.307 65.2969 300.12 65.0974 299.986 64.8379C299.856 64.5846 299.79 64.2826 299.785 63.9324H304.169V63.4777C304.169 62.926 304.092 62.4507 303.939 62.0519C303.786 61.6505 303.576 61.3199 303.308 61.0605C303.043 60.801 302.737 60.6098 302.391 60.4869C302.046 60.3613 301.68 60.2986 301.293 60.2986ZM341.075 60.2986C340.474 60.2986 339.951 60.4364 339.506 60.7123C339.061 60.9854 338.714 61.3677 338.465 61.8593C338.219 62.3482 338.097 62.9165 338.097 63.5638C338.097 64.2219 338.219 64.7942 338.465 65.2803C338.711 65.7637 339.062 66.138 339.518 66.4029C339.977 66.6651 340.522 66.7962 341.153 66.7962C341.642 66.7962 342.076 66.7224 342.456 66.5749C342.835 66.4247 343.147 66.2144 343.39 65.944C343.636 65.6709 343.802 65.3514 343.89 64.9855L342.505 64.8297C342.439 65.0072 342.342 65.1561 342.214 65.2763C342.086 65.3964 341.934 65.4879 341.759 65.5507C341.585 65.6108 341.389 65.6409 341.173 65.6409C340.851 65.6409 340.57 65.5727 340.329 65.4361C340.089 65.2969 339.902 65.0974 339.768 64.8379C339.639 64.5846 339.572 64.2826 339.568 63.9324H343.951V63.4777C343.951 62.926 343.875 62.4507 343.722 62.0519C343.569 61.6505 343.358 61.3199 343.091 61.0605C342.826 60.801 342.52 60.6098 342.173 60.4869C341.829 60.3613 341.463 60.2986 341.075 60.2986ZM359.135 60.2986C358.535 60.2986 358.012 60.4364 357.566 60.7123C357.121 60.9854 356.774 61.3677 356.526 61.8593C356.28 62.3482 356.157 62.9165 356.157 63.5638C356.157 64.2219 356.28 64.7942 356.526 65.2803C356.771 65.7637 357.122 66.138 357.579 66.4029C358.037 66.6651 358.582 66.7962 359.213 66.7962C359.702 66.7962 360.136 66.7224 360.516 66.5749C360.896 66.4247 361.207 66.2144 361.45 65.944C361.696 65.6709 361.863 65.3514 361.95 64.9855L360.565 64.8297C360.5 65.0072 360.403 65.1561 360.274 65.2763C360.146 65.3964 359.994 65.4879 359.82 65.5507C359.645 65.6108 359.45 65.6409 359.234 65.6409C358.912 65.6409 358.63 65.5727 358.39 65.4361C358.149 65.2969 357.962 65.0974 357.828 64.8379C357.699 64.5846 357.633 64.2826 357.628 63.9324H362.011V63.4777C362.011 62.926 361.935 62.4507 361.782 62.0519C361.629 61.6505 361.419 61.3199 361.151 61.0605C360.886 60.801 360.58 60.6098 360.233 60.4869C359.889 60.3613 359.523 60.2986 359.135 60.2986ZM375.607 60.2986C375.006 60.2986 374.483 60.4364 374.038 60.7123C373.593 60.9854 373.246 61.3677 372.997 61.8593C372.752 62.3482 372.629 62.9165 372.629 63.5638C372.629 64.2219 372.752 64.7942 372.997 65.2803C373.243 65.7637 373.594 66.138 374.05 66.4029C374.509 66.6651 375.054 66.7962 375.685 66.7962C376.174 66.7962 376.608 66.7224 376.988 66.5749C377.367 66.4247 377.679 66.2144 377.922 65.944C378.168 65.6709 378.334 65.3514 378.422 64.9855L377.037 64.8297C376.971 65.0072 376.875 65.1561 376.746 65.2763C376.618 65.3964 376.466 65.4879 376.291 65.5507C376.117 65.6108 375.921 65.6409 375.706 65.6409C375.383 65.6409 375.102 65.5727 374.861 65.4361C374.621 65.2969 374.434 65.0974 374.3 64.8379C374.171 64.5846 374.104 64.2826 374.1 63.9324H378.483V63.4777C378.483 62.926 378.407 62.4507 378.254 62.0519C378.101 61.6505 377.89 61.3199 377.623 61.0605C377.358 60.801 377.052 60.6098 376.705 60.4869C376.361 60.3613 375.995 60.2986 375.607 60.2986ZM309.623 58.2827V61.421H309.561C309.485 61.2681 309.377 61.1055 309.238 60.9335C309.098 60.7587 308.91 60.6098 308.672 60.4869C308.435 60.3613 308.131 60.2986 307.763 60.2986C307.279 60.2986 306.841 60.4227 306.448 60.6712C306.054 60.9171 305.742 61.2817 305.509 61.7652C305.28 62.2458 305.165 62.8359 305.165 63.5351C305.165 64.226 305.279 64.8133 305.505 65.2967C305.732 65.7801 306.041 66.1489 306.431 66.4029C306.822 66.6569 307.264 66.7839 307.759 66.7839C308.119 66.7839 308.418 66.7238 308.656 66.6036C308.894 66.4835 309.085 66.3386 309.229 66.1693C309.374 65.9973 309.485 65.8348 309.561 65.6819H309.651V66.6733H311.11V58.2827H309.623ZM214.255 64.9689C214.006 64.9689 213.793 65.0564 213.616 65.2312C213.438 65.406 213.351 65.6163 213.354 65.8621C213.351 66.1134 213.438 66.3264 213.616 66.5012C213.793 66.6759 214.006 66.7635 214.255 66.7635C214.416 66.7635 214.564 66.7238 214.698 66.6446C214.834 66.5627 214.943 66.4534 215.025 66.3169C215.11 66.1803 215.154 66.0287 215.156 65.8621C215.154 65.6163 215.062 65.406 214.882 65.2312C214.704 65.0564 214.495 64.9689 214.255 64.9689ZM241.115 64.9689C240.866 64.9689 240.653 65.0564 240.476 65.2312C240.298 65.406 240.211 65.6163 240.213 65.8621C240.211 66.1134 240.298 66.3264 240.476 66.5012C240.653 66.6759 240.866 66.7635 241.115 66.7635C241.276 66.7635 241.423 66.7238 241.557 66.6446C241.694 66.5627 241.803 66.4534 241.885 66.3169C241.97 66.1803 242.013 66.0287 242.016 65.8621C242.013 65.6163 241.922 65.406 241.741 65.2312C241.564 65.0564 241.355 64.9689 241.115 64.9689ZM266.476 58.8728V60.3804H265.583V61.5275H266.476V65.0263C266.473 65.4196 266.558 65.7475 266.73 66.0097C266.905 66.2718 267.141 66.4657 267.439 66.5913C267.736 66.7142 268.071 66.7703 268.442 66.7594C268.653 66.754 268.83 66.7348 268.975 66.702C269.122 66.6693 269.236 66.6392 269.315 66.6119L269.065 65.4525C269.024 65.4634 268.964 65.4756 268.885 65.4893C268.808 65.5029 268.724 65.5097 268.631 65.5097C268.508 65.5097 268.396 65.4907 268.295 65.4525C268.194 65.4143 268.112 65.3431 268.049 65.2393C267.989 65.1328 267.959 64.9798 267.959 64.7806V61.5275H269.2V60.3804H267.959V58.8728H266.476ZM323.462 58.8728V60.3804H322.569V61.5275H323.462V65.0263C323.46 65.4196 323.544 65.7475 323.716 66.0097C323.891 66.2718 324.127 66.4657 324.425 66.5913C324.723 66.7142 325.057 66.7703 325.429 66.7594C325.639 66.754 325.817 66.7348 325.961 66.702C326.109 66.6693 326.222 66.6392 326.302 66.6119L326.052 65.4525C326.011 65.4634 325.95 65.4756 325.871 65.4893C325.795 65.5029 325.71 65.5097 325.617 65.5097C325.494 65.5097 325.382 65.4907 325.281 65.4525C325.18 65.4143 325.098 65.3431 325.035 65.2393C324.975 65.1328 324.945 64.9798 324.945 64.7806V61.5275H326.187V60.3804H324.945V58.8728H323.462ZM334.47 58.8728V60.3804H333.577V61.5275H334.47V65.0263C334.467 65.4196 334.552 65.7475 334.724 66.0097C334.898 66.2718 335.135 66.4657 335.433 66.5913C335.73 66.7142 336.065 66.7703 336.436 66.7594C336.646 66.754 336.824 66.7348 336.969 66.702C337.116 66.6693 337.23 66.6392 337.309 66.6119L337.059 65.4525C337.018 65.4634 336.958 65.4756 336.879 65.4893C336.802 65.5029 336.718 65.5097 336.625 65.5097C336.502 65.5097 336.39 65.4907 336.289 65.4525C336.188 65.4143 336.106 65.3431 336.043 65.2393C335.983 65.1328 335.953 64.9798 335.953 64.7806V61.5275H337.194V60.3804H335.953V58.8728H334.47ZM114.545 60.3804V64.3873C114.545 64.8897 114.633 65.3186 114.811 65.6736C114.988 66.0259 115.234 66.295 115.548 66.4808C115.865 66.6637 116.23 66.7552 116.642 66.7552C117.115 66.7552 117.512 66.6433 117.835 66.4193C118.159 66.1954 118.393 65.9071 118.535 65.5548H118.601V66.6733H120.039V60.3804H118.556V64.0267C118.556 64.3462 118.489 64.6126 118.355 64.8256C118.224 65.0359 118.056 65.1944 117.851 65.3009C117.646 65.4074 117.434 65.4606 117.216 65.4606C116.861 65.4606 116.574 65.3432 116.355 65.1083C116.137 64.8735 116.028 64.5564 116.028 64.1577V60.3804H114.545ZM259.039 60.3804V64.3873C259.039 64.8897 259.128 65.3186 259.305 65.6736C259.483 66.0259 259.728 66.295 260.042 66.4808C260.359 66.6637 260.724 66.7552 261.136 66.7552C261.609 66.7552 262.006 66.6433 262.329 66.4193C262.654 66.1954 262.887 65.9071 263.029 65.5548H263.095V66.6733H264.533V60.3804H263.05V64.0267C263.05 64.3462 262.983 64.6126 262.849 64.8256C262.718 65.0359 262.55 65.1944 262.345 65.3009C262.14 65.4074 261.928 65.4606 261.71 65.4606C261.355 65.4606 261.068 65.3432 260.85 65.1083C260.631 64.8735 260.522 64.5564 260.522 64.1577V60.3804H259.039ZM107.185 58.2827V66.6733H108.705V63.8382H110.311C110.959 63.8382 111.504 63.7193 111.946 63.4817C112.389 63.2414 112.723 62.9123 112.95 62.4945C113.177 62.0766 113.29 61.5985 113.29 61.0605C113.29 60.5279 113.177 60.0526 112.95 59.6347C112.726 59.2141 112.394 58.8836 111.954 58.6432C111.517 58.4029 110.976 58.2827 110.332 58.2827H107.185ZM124.931 60.2986C124.462 60.2986 124.067 60.4022 123.747 60.6098C123.431 60.8174 123.2 61.0974 123.055 61.4497H122.981V60.3804H121.564V66.6733H123.047V62.986C123.047 62.6829 123.103 62.4248 123.215 62.2118C123.33 61.9987 123.487 61.8361 123.686 61.7241C123.888 61.6094 124.119 61.5521 124.378 61.5521C124.761 61.5521 125.06 61.671 125.276 61.9086C125.494 62.1462 125.603 62.4753 125.603 62.8959V66.6733H127.086V62.6665C127.089 62.164 127 61.7365 126.82 61.3842C126.643 61.0319 126.391 60.7628 126.066 60.5771C125.744 60.3913 125.366 60.2986 124.931 60.2986ZM142.102 60.2986C141.646 60.2986 141.251 60.4037 140.918 60.614C140.587 60.8216 140.352 61.1001 140.213 61.4497H140.147C140.027 61.0946 139.82 60.8146 139.525 60.6098C139.232 60.4023 138.873 60.2986 138.447 60.2986C138.027 60.2986 137.665 60.4009 137.361 60.6057C137.058 60.8079 136.841 61.0892 136.71 61.4497H136.636V60.3804H135.219V66.6733H136.702V62.8467C136.702 62.5873 136.754 62.3606 136.858 62.1667C136.961 61.9701 137.101 61.8185 137.276 61.712C137.45 61.6028 137.644 61.5481 137.857 61.5481C138.171 61.5481 138.425 61.645 138.619 61.8389C138.816 62.0328 138.914 62.2924 138.914 62.6174V66.6733H140.369V62.7485C140.369 62.3935 140.468 62.1052 140.668 61.884C140.87 61.66 141.15 61.5481 141.508 61.5481C141.808 61.5481 142.062 61.6395 142.27 61.8225C142.477 62.0028 142.581 62.2883 142.581 62.6788V66.6733H144.068V62.4494C144.068 61.7475 143.885 61.2134 143.519 60.8475C143.153 60.4815 142.681 60.2986 142.102 60.2986ZM148.5 58.2827V66.6733H153.99V65.3992H150.02V63.109H153.674V61.8349H150.02V59.5569H153.957V58.2827H148.5ZM158.81 60.2986C158.34 60.2986 157.946 60.4022 157.626 60.6098C157.309 60.8174 157.078 61.0974 156.934 61.4497H156.86V60.3804H155.442V66.6733H156.925V62.986C156.925 62.6829 156.982 62.4248 157.094 62.2118C157.208 61.9987 157.365 61.8361 157.565 61.7241C157.767 61.6094 157.998 61.5521 158.257 61.5521C158.639 61.5521 158.938 61.671 159.154 61.9086C159.373 62.1462 159.482 62.4753 159.482 62.8959V66.6733H160.965V62.6665C160.968 62.164 160.879 61.7365 160.699 61.3842C160.521 61.0319 160.27 60.7628 159.945 60.5771C159.623 60.3913 159.244 60.2986 158.81 60.2986ZM172.368 60.2903C172.007 60.2903 171.686 60.39 171.405 60.5894C171.127 60.786 170.93 61.066 170.815 61.4293H170.75V60.3804H169.312V66.6733H170.795V62.9738C170.795 62.7062 170.856 62.4698 170.979 62.2649C171.102 62.0602 171.27 61.9004 171.483 61.7857C171.699 61.6683 171.942 61.6095 172.212 61.6095C172.338 61.6095 172.468 61.6191 172.601 61.6382C172.738 61.6546 172.838 61.6738 172.901 61.6956V60.3313C172.832 60.3176 172.746 60.3081 172.642 60.3026C172.541 60.2944 172.45 60.2903 172.368 60.2903ZM190.412 58.2827V66.6733H191.932V63.8382H193.538C194.185 63.8382 194.73 63.7193 195.173 63.4817C195.615 63.2414 195.95 62.9123 196.176 62.4945C196.403 62.0766 196.516 61.5985 196.516 61.0605C196.516 60.5279 196.403 60.0526 196.176 59.6347C195.952 59.2141 195.62 58.8836 195.181 58.6432C194.744 58.4029 194.203 58.2827 193.558 58.2827H190.412ZM197.292 58.2827L200.245 66.6733H202.122L205.08 58.2827H203.408L201.229 64.8871H201.143L198.959 58.2827H197.292ZM205.816 58.2827V59.5569H208.41V66.6733H209.917V59.5569H212.511V58.2827H205.816ZM219.356 58.2827V66.6733H224.571V65.3992H220.876V58.2827H219.356ZM224.451 58.2827V59.5569H227.045V66.6733H228.552V59.5569H231.146V58.2827H224.451ZM232.436 58.2827V66.6733H235.28C236.132 66.6733 236.861 66.5053 237.467 66.1693C238.076 65.8334 238.542 65.3513 238.864 64.7232C239.189 64.095 239.352 63.3438 239.352 62.4698C239.352 61.5986 239.191 60.8502 238.868 60.2248C238.546 59.5993 238.085 59.1199 237.484 58.7867C236.886 58.4508 236.17 58.2827 235.337 58.2827H232.436ZM253.165 58.2827L250.211 66.6733H251.833L252.527 64.6043H255.682L256.377 66.6733H257.999L255.041 58.2827H253.165ZM270.576 58.2827V66.6733H272.059V62.986C272.059 62.6829 272.116 62.4248 272.231 62.2118C272.348 61.9987 272.51 61.8361 272.714 61.7241C272.922 61.6094 273.157 61.5521 273.419 61.5521C273.81 61.5521 274.113 61.671 274.329 61.9086C274.547 62.1435 274.656 62.4726 274.656 62.8959V66.6733H276.139V62.6665C276.139 62.1585 276.049 61.7282 275.869 61.3759C275.692 61.0236 275.44 60.756 275.115 60.573C274.79 60.39 274.409 60.2986 273.972 60.2986C273.492 60.2986 273.095 60.4022 272.784 60.6098C272.475 60.8146 272.247 61.0946 272.1 61.4497H272.026V58.2827H270.576ZM287.727 60.2903C287.366 60.2903 287.045 60.39 286.764 60.5894C286.485 60.786 286.289 61.066 286.174 61.4293H286.108V60.3804H284.67V66.6733H286.153V62.9738C286.153 62.7062 286.215 62.4698 286.338 62.2649C286.461 62.0602 286.629 61.9004 286.842 61.7857C287.057 61.6683 287.301 61.6095 287.571 61.6095C287.697 61.6095 287.826 61.6191 287.96 61.6382C288.097 61.6546 288.197 61.6738 288.259 61.6956V60.3313C288.191 60.3176 288.105 60.3081 288.001 60.3026C287.9 60.2944 287.809 60.2903 287.727 60.2903ZM289.245 60.3804V66.6733H290.728V60.3804H289.245ZM348.133 58.2827V66.6733H350.976C351.828 66.6733 352.558 66.5053 353.164 66.1693C353.773 65.8334 354.239 65.3513 354.561 64.7232C354.886 64.095 355.049 63.3438 355.049 62.4698C355.049 61.5986 354.887 60.8502 354.565 60.2248C354.243 59.5993 353.781 59.1199 353.18 58.7867C352.582 58.4508 351.867 58.2827 351.034 58.2827H348.133ZM369.891 58.2827V66.6733H371.374V58.2827H369.891ZM382.794 60.2903C382.434 60.2903 382.113 60.39 381.831 60.5894C381.553 60.786 381.356 61.066 381.242 61.4293H381.176V60.3804H379.738V66.6733H381.221V62.9738C381.221 62.7062 381.283 62.4698 381.405 62.2649C381.528 62.0602 381.696 61.9004 381.909 61.7857C382.125 61.6683 382.368 61.6095 382.639 61.6095C382.764 61.6095 382.894 61.6191 383.028 61.6382C383.164 61.6546 383.264 61.6738 383.327 61.6956V60.3313C383.259 60.3176 383.172 60.3081 383.069 60.3026C382.968 60.2944 382.876 60.2903 382.794 60.2903ZM289.99 57.8771C289.755 57.8771 289.553 57.9564 289.384 58.1148C289.215 58.2704 289.13 58.4603 289.13 58.6843C289.13 58.9055 289.215 59.0954 289.384 59.2538C289.553 59.4094 289.755 59.4874 289.99 59.4874C290.228 59.4874 290.43 59.4094 290.597 59.2538C290.766 59.0954 290.851 58.9054 290.851 58.6843C290.851 58.4603 290.766 58.2704 290.597 58.1148C290.43 57.9564 290.228 57.8771 289.99 57.8771Z"
        fillRule="evenodd"
        clipRule="evenodd"
        className={cn(
          `fill-primary-600 dark:fill-primary-600 stroke-transparent dark:stroke-transparent`,
          {
            "fill-transparent dark:fill-transparent": fill === "none",
            "stroke-foreground dark:stroke-foreground": outline,
          },
        )}
      />
    </svg>
  );
}
