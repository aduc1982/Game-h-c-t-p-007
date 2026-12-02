import { BadgeDefinition, Challenge, DataNode } from '../types/game';

export const DATA_NODES: DataNode[] = [
  // HỌC KỲ 1
  {
    id: 'hk1-so-huu-ti',
    semester: 'HK1',
    order: 1,
    codeName: 'Lõi 01',
    title: 'Số hữu tỉ & Số thực',
    subtitle: 'Phân số, lũy thừa bậc chẵn và bẫy quy tắc dấu ngoặc',
    chapters: 'Chương I & II',
    estimatedMinutes: 10,
    challengeIds: ['hk1-n1-c1', 'hk1-n1-c2', 'hk1-n1-c3'],
  },
  {
    id: 'hk1-goc-song-song',
    semester: 'HK1',
    order: 2,
    codeName: 'Lõi 02',
    title: 'Góc & Đường thẳng song song',
    subtitle: 'Góc đối đỉnh, đồng vị, so le trong và tia phân giác',
    chapters: 'Chương III',
    estimatedMinutes: 12,
    challengeIds: ['hk1-n2-c1', 'hk1-n2-c2', 'hk1-n2-c3'],
  },
  {
    id: 'hk1-tam-giac-bang-nhau',
    semester: 'HK1',
    order: 3,
    codeName: 'Lõi 03',
    title: 'Tam giác bằng nhau',
    subtitle: 'Các trường hợp bằng nhau và suy luận chứng minh hình học',
    chapters: 'Chương IV',
    estimatedMinutes: 12,
    challengeIds: ['hk1-n3-c1', 'hk1-n3-c2', 'hk1-n3-c3'],
  },
  {
    id: 'hk1-bieu-do-du-lieu',
    semester: 'HK1',
    order: 4,
    codeName: 'Lõi 04',
    title: 'Thu thập & Biểu diễn dữ liệu',
    subtitle: 'Đọc hiểu biểu đồ đoạn thẳng, biểu đồ quạt tròn và tỉ lệ %',
    chapters: 'Chương V',
    estimatedMinutes: 10,
    challengeIds: ['hk1-n4-c1', 'hk1-n4-c2', 'hk1-n4-c3'],
  },

  // HỌC KỲ 2
  {
    id: 'hk2-ti-le-thuc',
    semester: 'HK2',
    order: 5,
    codeName: 'Lõi 05',
    title: 'Tỉ lệ thức & Đại lượng tỉ lệ',
    subtitle: 'Tính chất dãy tỉ số bằng nhau và bài toán tỉ lệ nghịch',
    chapters: 'Chương VI',
    estimatedMinutes: 10,
    challengeIds: ['hk2-n5-c1', 'hk2-n5-c2', 'hk2-n5-c3'],
  },
  {
    id: 'hk2-da-thuc',
    semester: 'HK2',
    order: 6,
    codeName: 'Lõi 06',
    title: 'Biểu thức đại số & Đa thức',
    subtitle: 'Tính giá trị, cộng trừ đa thức một biến và tìm nghiệm',
    chapters: 'Chương VII',
    estimatedMinutes: 12,
    challengeIds: ['hk2-n6-c1', 'hk2-n6-c2', 'hk2-n6-c3'],
  },
  {
    id: 'hk2-tam-giac-lang-tru',
    semester: 'HK2',
    order: 7,
    codeName: 'Lõi 07',
    title: 'Quan hệ tam giác & Lăng trụ đứng',
    subtitle: 'Quan hệ cạnh - góc, bất đẳng thức tam giác và thể tích khối',
    chapters: 'Chương IX & X',
    estimatedMinutes: 12,
    challengeIds: ['hk2-n7-c1', 'hk2-n7-c2', 'hk2-n7-c3'],
  },
  {
    id: 'hk2-xac-suat',
    semester: 'HK2',
    order: 8,
    codeName: 'Lõi 08',
    title: 'Biến cố & Xác suất',
    subtitle: 'Phân loại biến cố và tính xác suất kết hợp hình học',
    chapters: 'Chương VIII',
    estimatedMinutes: 12,
    challengeIds: ['hk2-n8-c1', 'hk2-n8-c2', 'hk2-n8-c3'],
  },
];

export const CHALLENGES: Challenge[] = [
  // ==========================================
  // LÕI 1: SỐ HỮU TỈ & SỐ THỰC (HK1)
  // ==========================================
  {
    id: 'hk1-n1-c1',
    nodeId: 'hk1-so-huu-ti',
    semester: 'HK1',
    topic: 'Số hữu tỉ',
    difficulty: 'Khởi động',
    type: 'input',
    title: 'Phân bổ dung lượng pin dự phòng',
    prompt:
      'Một máy chủ tiêu thụ 3/5 dung lượng pin dự phòng cho phiên quét thứ nhất và 1/4 dung lượng pin cho phiên quét thứ hai. Phần dung lượng pin còn lại chiếm bao nhiêu phần của pin dự phòng? (Nhập phân số tối giản dạng a/b hoặc số thập phân).',
    hints: [
      'Quy đồng mẫu số chung của 5 và 4 là 20.',
      'Tính tổng phần đã dùng (3/5 + 1/4), sau đó lấy 1 trừ đi tổng vừa tìm được.',
    ],
    solution: {
      steps: [
        'Tổng phần pin đã sử dụng trong hai phiên quét: 3/5 + 1/4 = 12/20 + 5/20 = 17/20 (dung lượng pin).',
        'Phần dung lượng pin còn lại chiếm: 1 - 17/20 = 20/20 - 17/20 = 3/20 (hay 0,15).',
      ],
      commonMistake:
        'Cộng thẳng tử với tử, mẫu với mẫu (ra 4/9) hoặc chỉ tính tổng phần đã tiêu thụ (17/20) mà quên lấy 1 trừ đi.',
    },
    baseXp: 30,
    inputConfig: {
      kind: 'number',
      numericValue: 0.15,
      requireReducedFraction: true,
      acceptedStrings: ['3/20', '0.15', '0,15'],
      formatHint: 'Nhập phân số tối giản dạng a/b (ví dụ 3/20) hoặc số thập phân (0,15).',
    },
  },
  {
    id: 'hk1-n1-c2',
    nodeId: 'hk1-so-huu-ti',
    semester: 'HK1',
    topic: 'Quy tắc dấu ngoặc',
    difficulty: 'Tăng tốc',
    type: 'spot-error',
    title: 'Phá bẫy quy tắc dấu ngoặc',
    prompt:
      'Tìm bước sai đầu tiên trong lời giải tính A = 5/7 - (5/7 - 2/3) + 1/3 và nhập kết quả đúng của A:',
    hints: [
      'Kiểm tra kỹ phép biến đổi bỏ dấu ngoặc có dấu "-" đứng đằng trước.',
      'Khi bỏ dấu ngoặc có dấu "-" đứng trước, phải đổi dấu TẤT CẢ các số hạng bên trong ngoặc: -(5/7 - 2/3) = -5/7 + 2/3.',
    ],
    solution: {
      steps: [
        'Lời giải mẫu sai ngay từ Bước 1 vì chưa đổi dấu hạng tử "- 2/3" thành "+ 2/3" khi phá ngoặc trước dấu trừ.',
        'Lời giải đúng: A = 5/7 - 5/7 + 2/3 + 1/3 = (5/7 - 5/7) + (2/3 + 1/3) = 0 + 3/3 = 1.',
      ],
      commonMistake:
        'Chỉ đổi dấu số hạng đầu tiên trong ngoặc (-5/7) mà quên đổi dấu các số hạng đứng sau.',
    },
    baseXp: 45,
    spotErrorConfig: {
      steps: [
        { label: 'Bước 1', content: 'A = 5/7 - 5/7 - 2/3 + 1/3' },
        { label: 'Bước 2', content: 'A = (5/7 - 5/7) + (-2/3 + 1/3)' },
        { label: 'Bước 3', content: 'A = 0 + (-1/3)' },
        { label: 'Bước 4', content: 'A = -1/3' },
      ],
      correctErrorStepIndex: 0,
      correctionPrompt: 'Nhập giá trị đúng của biểu thức A sau khi sửa:',
      correctionInput: {
        kind: 'number',
        numericValue: 1,
        acceptedStrings: ['1', '1.0', '3/3'],
        formatHint: 'Nhập một số nguyên hoặc phân số tối giản.',
      },
    },
  },
  {
    id: 'hk1-n1-c3',
    nodeId: 'hk1-so-huu-ti',
    semester: 'HK1',
    topic: 'Số thực & Lũy thừa',
    difficulty: 'Thử thách',
    type: 'input',
    title: 'Giải mã phương trình lũy thừa bậc chẵn',
    prompt:
      'Tìm tất cả các giá trị của x thỏa mãn (2x - 1)² = 9/16. Nhập TỔNG của tất cả các giá trị x tìm được.',
    hints: [
      'Vì (3/4)² = 9/16 và (-3/4)² = 9/16 nên 2x - 1 có thể nhận hai giá trị đối nhau.',
      'Giải hai trường hợp: 2x - 1 = 3/4 (tìm được x = 7/8) và 2x - 1 = -3/4 (tìm được x = 1/8), rồi cộng hai giá trị x lại.',
    ],
    solution: {
      steps: [
        'Ta có (2x - 1)² = (3/4)² nên suy ra hai trường hợp: 2x - 1 = 3/4 hoặc 2x - 1 = -3/4.',
        'Trường hợp 1: 2x - 1 = 3/4 => 2x = 7/4 => x = 7/8.',
        'Trường hợp 2: 2x - 1 = -3/4 => 2x = 1/4 => x = 1/8.',
        'Tổng các giá trị x tìm được là: 7/8 + 1/8 = 8/8 = 1.',
      ],
      commonMistake:
        'Quên trường hợp giá trị âm 2x - 1 = -3/4 nên chỉ tìm được một nghiệm x = 7/8.',
    },
    baseXp: 60,
    inputConfig: {
      kind: 'number',
      numericValue: 1,
      acceptedStrings: ['1', '1.0', '1,0', '8/8'],
      formatHint: 'Nhập tổng của các giá trị x (số nguyên hoặc phân số).',
    },
  },

  // ==========================================
  // LÕI 2: GÓC & ĐƯỜNG THẲNG SONG SONG (HK1)
  // ==========================================
  {
    id: 'hk1-n2-c1',
    nodeId: 'hk1-goc-song-song',
    semester: 'HK1',
    topic: 'Góc & Đường thẳng song song',
    difficulty: 'Khởi động',
    type: 'match-pairs',
    title: 'Nhận diện cặp góc trên đường cắt song song',
    prompt:
      'Quan sát hình vẽ hai đường thẳng song song xy // zt nằm ngang, cắt bởi đường thẳng c tại A (trên xy) và B (trên zt). Tại A đánh số 4 góc theo chiều kim đồng hồ từ góc trên-phải: A1 (trên-phải), A4 (dưới-phải), A3 (dưới-trái), A2 (trên-trái). Tại B đánh số tương tự (B1 là góc trên-phải). Hãy ghép 4 cặp góc với tên quan hệ đúng:',
    diagram: 'parallel-angles-4',
    hints: [
      'Hai góc đối đỉnh có chung đỉnh và mỗi cạnh của góc này là tia đối của một cạnh góc kia. Hai góc đồng vị nằm ở cùng vị trí tương ứng tại hai giao điểm.',
      'Hai góc nằm giữa hai đường thẳng song song: nếu ở hai phía đường cắt c là so le trong, còn nếu ở cùng một phía đường cắt c là trong cùng phía.',
    ],
    solution: {
      steps: [
        '(A1, A3): Cùng đỉnh A, ở vị trí đối nhau qua đỉnh A => Hai góc đối đỉnh.',
        '(A1, B1): Đều nằm ở góc phần tư trên-bên phải tại A và B => Hai góc đồng vị.',
        '(A3, B1): Đều nằm giữa xy và zt, nhưng A3 ở bên trái đường cắt c còn B1 ở bên phải => Hai góc so le trong.',
        '(A4, B1): Đều nằm giữa xy và zt và cùng nằm bên phải đường cắt c => Hai góc trong cùng phía.',
      ],
      commonMistake:
        'Nhầm lẫn giữa cặp góc so le trong (khác phía đường cắt c) và cặp góc trong cùng phía (cùng phía đường cắt c).',
    },
    baseXp: 35,
    matchPairsConfig: {
      pairs: [
        { id: 'p1', left: 'Cặp góc (A1, A3)', right: 'Hai góc đối đỉnh' },
        { id: 'p2', left: 'Cặp góc (A1, B1)', right: 'Hai góc đồng vị' },
        { id: 'p3', left: 'Cặp góc (A3, B1)', right: 'Hai góc so le trong' },
        { id: 'p4', left: 'Cặp góc (A4, B1)', right: 'Hai góc trong cùng phía' },
      ],
    },
  },
  {
    id: 'hk1-n2-c2',
    nodeId: 'hk1-goc-song-song',
    semester: 'HK1',
    topic: 'Góc đối đỉnh & Tia phân giác',
    difficulty: 'Tăng tốc',
    type: 'input',
    title: 'Tính góc qua tia đối và phân giác',
    prompt:
      'Cho hai đường thẳng ab và cd cắt nhau tại O tạo thành góc aOc = 54°. Tia Om là tia phân giác của góc bOd (góc đối đỉnh với góc aOc). Tính số đo góc aOm (đơn vị: độ).',
    diagram: 'intersecting-bisector',
    hints: [
      'Tính số đo góc bOd dựa vào tính chất hai góc đối đỉnh, sau đó dùng tính chất tia phân giác Om để tìm góc bOm.',
      'Vì Oa và Ob là hai tia đối nhau nên góc aOm và góc bOm là hai góc kề bù (tổng bằng 180°).',
    ],
    solution: {
      steps: [
        'Vì góc bOd và góc aOc là hai góc đối đỉnh nên góc bOd = góc aOc = 54°.',
        'Vì Om là tia phân giác của góc bOd nên góc bOm = góc bOd / 2 = 54° / 2 = 27°.',
        'Vì Oa và Ob là hai tia đối nhau nên góc aOm + góc bOm = 180° (hai góc kề bù).',
        'Suy ra góc aOm = 180° - 27° = 153°.',
      ],
      commonMistake:
        'Cộng nhầm 54° + 27° = 81° hoặc lấy nhầm góc nhọn 27° làm đáp án thay vì góc tù aOm.',
    },
    baseXp: 45,
    inputConfig: {
      kind: 'number',
      numericValue: 153,
      acceptedStrings: ['153', '153°', '153 độ'],
      formatHint: 'Nhập số đo góc (chỉ cần nhập số hoặc kèm đơn vị độ).',
      unitLabel: 'độ',
    },
  },
  {
    id: 'hk1-n2-c3',
    nodeId: 'hk1-goc-song-song',
    semester: 'HK1',
    topic: 'Tia phân giác & Đường song song',
    difficulty: 'Thử thách',
    type: 'code-lock',
    title: 'Mở khóa hệ tọa độ song song',
    prompt:
      'Cho hai đường thẳng song song xy // zt (x, z bên trái; y, t bên phải). Đoạn AB nối A trên xy và B trên zt sao cho góc nhọn yAB = 70°. Tia Am là tia phân giác của góc xAB. Giải mã khóa 3 ô [X - Y - Z]:',
    diagram: 'parallel-bisector-lock',
    hints: [
      'Góc xAB và góc yAB là hai góc kề bù nên có tổng số đo bằng 180°.',
      'Tia phân giác Am chia góc xAB thành hai góc bằng nhau; góc ABz và góc yAB nằm ở vị trí so le trong.',
    ],
    solution: {
      steps: [
        'Ta có góc xAB + góc yAB = 180° (hai góc kề bù) => X = góc xAB = 180° - 70° = 110°.',
        'Vì Am là tia phân giác của góc xAB nên Y = góc mAB = góc xAB / 2 = 110° / 2 = 55°.',
        'Vì xy // zt nên góc ABz = góc yAB = 70° (hai góc so le trong), do đó Z = 70.',
      ],
      commonMistake:
        'Tính nhầm góc tù xAB bằng 70° hoặc nhầm góc so le trong của yAB thành góc trong cùng phía (110°).',
    },
    baseXp: 65,
    codeLockConfig: {
      slots: [
        { key: 'X', label: 'Số đo góc xAB', expectedValue: 110, unit: '°' },
        { key: 'Y', label: 'Số đo góc mAB', expectedValue: 55, unit: '°' },
        { key: 'Z', label: 'Số đo góc ABz', expectedValue: 70, unit: '°' },
      ],
    },
  },

  // ==========================================
  // LÕI 3: TAM GIÁC BẰNG NHAU (HK1)
  // ==========================================
  {
    id: 'hk1-n3-c1',
    nodeId: 'hk1-tam-giac-bang-nhau',
    semester: 'HK1',
    topic: 'Các trường hợp bằng nhau của tam giác',
    difficulty: 'Khởi động',
    type: 'match-pairs',
    title: 'Ghép chuẩn tiêu chí bằng nhau',
    prompt:
      'Xét hai tam giác ΔABC và ΔDEF. Hãy ghép mỗi bộ điều kiện cho sẵn với trường hợp bằng nhau tương ứng đúng:',
    hints: [
      'Chú ý vị trí góc xen giữa hai cạnh (c.g.c) hoặc cạnh xen giữa hai góc (g.c.g).',
      'Với hai tam giác vuông (góc A = góc D = 90°), nếu có cạnh huyền và một cạnh góc vuông bằng nhau thì áp dụng trường hợp đặc biệt của tam giác vuông.',
    ],
    solution: {
      steps: [
        'AB = DE, BC = EF, AC = DF: Ba cặp cạnh tương ứng bằng nhau => c.c.c.',
        'AB = DE, ∠B = ∠E, BC = EF: Hai cạnh và góc xen giữa (góc B xen giữa AB và BC) => c.g.c.',
        '∠B = ∠E, BC = EF, ∠C = ∠F: Hai góc và cạnh xen giữa BC => g.c.g.',
        '∠A = ∠D = 90°, BC = EF, AB = DE: BC, EF là hai cạnh huyền; AB, DE là cạnh góc vuông => cạnh huyền - cạnh góc vuông.',
      ],
      commonMistake:
        'Nhầm lẫn điều kiện góc phải xen giữa hai cạnh khi xét trường hợp c.g.c.',
    },
    baseXp: 35,
    matchPairsConfig: {
      pairs: [
        {
          id: 't1',
          left: 'AB = DE, BC = EF, AC = DF',
          right: 'Bằng nhau theo trường hợp c.c.c',
        },
        {
          id: 't2',
          left: 'AB = DE, ∠B = ∠E, BC = EF',
          right: 'Bằng nhau theo trường hợp c.g.c',
        },
        {
          id: 't3',
          left: '∠B = ∠E, BC = EF, ∠C = ∠F',
          right: 'Bằng nhau theo trường hợp g.c.g',
        },
        {
          id: 't4',
          left: '∠A = ∠D = 90°, BC = EF, AB = DE',
          right: 'Trường hợp cạnh huyền - cạnh góc vuông',
        },
      ],
    },
  },
  {
    id: 'hk1-n3-c2',
    nodeId: 'hk1-tam-giac-bang-nhau',
    semester: 'HK1',
    topic: 'Tam giác bằng nhau',
    difficulty: 'Tăng tốc',
    type: 'order-steps',
    title: 'Khôi phục chuỗi chứng minh vuông góc',
    prompt:
      'Cho tam giác ABC có AB = AC, M là trung điểm của cạnh BC (xem hình minh họa). Hãy sắp xếp 4 bước sau theo đúng trình tự logic để chứng minh AM vuông góc với BC:',
    diagram: 'isosceles-altitude',
    hints: [
      'Bắt đầu bằng việc xét hai tam giác ΔABM và ΔACM để liệt kê đủ 3 điều kiện bằng nhau.',
      'Sau khi suy ra hai góc tương ứng bằng nhau (AMB = AMC), cần nêu tính chất kề bù rồi mới kết luận bằng 90°.',
    ],
    solution: {
      steps: [
        'Bước 1: Xét ΔABM và ΔACM có đủ ba cặp cạnh bằng nhau (gt, trung điểm, cạnh chung).',
        'Bước 2: Kết luận hai tam giác bằng nhau theo trường hợp cạnh - cạnh - cạnh (c.c.c).',
        'Bước 3: Suy ra cặp góc tương ứng tại M bằng nhau (góc AMB = góc AMC).',
        'Bước 4: Kết hợp hai góc này kề bù (tổng 180°) để tính mỗi góc bằng 90°, từ đó kết luận AM ⊥ BC.',
      ],
      commonMistake:
        'Kết luận ngay AM ⊥ BC khi mới chỉ ra góc AMB = góc AMC mà quên giải thích chúng là hai góc kề bù.',
    },
    baseXp: 45,
    orderStepsConfig: {
      correctSteps: [
        {
          id: 's1',
          text: 'Xét ΔABM và ΔACM có: AB = AC (gt), BM = CM (M là trung điểm BC), AM là cạnh chung.',
        },
        {
          id: 's2',
          text: 'Suy ra ΔABM = ΔACM (c.c.c).',
        },
        {
          id: 's3',
          text: 'Suy ra góc AMB = góc AMC (hai góc tương ứng).',
        },
        {
          id: 's4',
          text: 'Mà góc AMB + góc AMC = 180° (hai góc kề bù), nên góc AMB = góc AMC = 90°, hay AM ⊥ BC.',
        },
      ],
    },
  },
  {
    id: 'hk1-n3-c3',
    nodeId: 'hk1-tam-giac-bang-nhau',
    semester: 'HK1',
    topic: 'Tam giác vuông bằng nhau',
    difficulty: 'Thử thách',
    type: 'input',
    title: 'Tính góc qua tam giác vuông bằng nhau',
    prompt:
      'Cho tam giác ABC có góc A = 70°, AB = AC. Tia phân giác của góc A cắt cạnh BC tại H. Kẻ HM ⊥ AB tại M và HN ⊥ AC tại N. Tính số đo góc MHN (đơn vị: độ).',
    diagram: 'isosceles-angle-bisector',
    hints: [
      'Vì AH là tia phân giác của góc A (70°) nên góc MAH = góc NAH = 35°.',
      'Trong tam giác vuông AMH (vuông tại M), tính góc AHM = 90° - 35°. Làm tương tự hoặc dùng ΔAMH = ΔANH (cạnh huyền - góc nhọn) để suy ra góc AHN, rồi cộng lại.',
    ],
    solution: {
      steps: [
        'Vì AH là tia phân giác của góc BAC = 70° nên góc MAH = góc NAH = 70° / 2 = 35°.',
        'Xét hai tam giác vuông ΔAMH (vuông tại M) và ΔANH (vuông tại N) có: AH là cạnh huyền chung, góc MAH = góc NAH (= 35°).',
        'Suy ra ΔAMH = ΔANH (cạnh huyền - góc nhọn).',
        'Trong tam giác vuông ΔAMH: góc AHM = 90° - 35° = 55°, suy ra góc AHN = góc AHM = 55°.',
        'Vì tia HA nằm giữa hai tia HM và HN nên góc MHN = góc AHM + góc AHN = 55° + 55° = 110°.',
      ],
      commonMistake:
        'Chỉ tính được góc AHM = 55° rồi kết luận ngay góc MHN = 55° mà quên nhân đôi (cộng góc AHN).',
    },
    baseXp: 60,
    inputConfig: {
      kind: 'number',
      numericValue: 110,
      acceptedStrings: ['110', '110°', '110 độ'],
      formatHint: 'Nhập số đo góc MHN (đơn vị độ).',
      unitLabel: 'độ',
    },
  },

  // ==========================================
  // LÕI 4: THU THẬP & BIỂU DIỄN DỮ LIỆU (HK1)
  // ==========================================
  {
    id: 'hk1-n4-c1',
    nodeId: 'hk1-bieu-do-du-lieu',
    semester: 'HK1',
    topic: 'Biểu đồ đoạn thẳng',
    difficulty: 'Khởi động',
    type: 'input',
    title: 'Đọc biên độ nhiệt phòng máy chủ',
    prompt:
      'Biểu đồ đoạn thẳng dưới đây ghi lại nhiệt độ phòng máy chủ qua 5 khung giờ trong ngày. Hỏi chênh lệch nhiệt độ giữa thời điểm nóng nhất và mát nhất là bao nhiêu °C?',
    diagram: 'line-chart-temp',
    hints: [
      'Xác định giá trị lớn nhất (đỉnh cao nhất) và giá trị nhỏ nhất (điểm thấp nhất) trên biểu đồ.',
      'Nhiệt độ cao nhất là 31°C (lúc 14:00) và thấp nhất là 22°C (lúc 08:00). Lấy hiệu hai số này.',
    ],
    solution: {
      steps: [
        'Quan sát biểu đồ: nhiệt độ cao nhất đạt 31°C vào lúc 14:00.',
        'Nhiệt độ thấp nhất là 22°C vào lúc 08:00.',
        'Độ chênh lệch nhiệt độ là: 31 - 22 = 9 (°C).',
      ],
      commonMistake:
        'Lấy nhầm giá trị đầu (08:00) trừ giá trị cuối (16:00) thay vì tìm giá trị cao nhất và thấp nhất.',
    },
    baseXp: 30,
    inputConfig: {
      kind: 'number',
      numericValue: 9,
      acceptedStrings: ['9', '9°c', '9 c'],
      formatHint: 'Nhập một số nguyên (đơn vị °C).',
      unitLabel: '°C',
    },
  },
  {
    id: 'hk1-n4-c2',
    nodeId: 'hk1-bieu-do-du-lieu',
    semester: 'HK1',
    topic: 'Phân tích tỉ lệ phần trăm',
    difficulty: 'Tăng tốc',
    type: 'spot-error',
    title: 'Soát lỗi thống kê câu lạc bộ',
    prompt:
      'Một cuộc khảo sát 120 học sinh tham gia câu lạc bộ thu được tỉ lệ: Tin học 40%, Robotics 25%, Toán học 20%, Cờ vua 15%. Hãy tìm bước sai đầu tiên trong bài tính hiệu số học sinh giữa nhóm Tin học và nhóm Cờ vua, sau đó nhập kết quả đúng:',
    hints: [
      'Kiểm tra từng phép nhân phần trăm với tổng số 120 học sinh.',
      'Tính lại 120 × 15% = 120 × 15 / 100.',
    ],
    solution: {
      steps: [
        'Bước 1 đúng: 120 × 40% = 48 (học sinh).',
        'Bước 2 SAI: 120 × 15% = 18 (học sinh), không phải 15 (người giải nhầm 15% thành 15 bạn).',
        'Hiệu số học sinh đúng là: 48 - 18 = 30 (học sinh). Hoặc tính nhanh: 120 × (40% - 15%) = 120 × 25% = 30.',
      ],
      commonMistake:
        'Nhầm lẫn giữa số phần trăm (15%) và số lượng học sinh thực tế (15 học sinh) khi tổng mẫu khác 100.',
    },
    baseXp: 45,
    spotErrorConfig: {
      steps: [
        { label: 'Bước 1', content: 'Số học sinh chọn Tin học là: 120 × 40% = 48 (học sinh).' },
        { label: 'Bước 2', content: 'Số học sinh chọn Cờ vua là: 120 × 15% = 15 (học sinh).' },
        { label: 'Bước 3', content: 'Hiệu số học sinh là: 48 - 15 = 33 (học sinh).' },
      ],
      correctErrorStepIndex: 1,
      correctionPrompt: 'Nhập hiệu số học sinh đúng giữa nhóm Tin học và Cờ vua:',
      correctionInput: {
        kind: 'number',
        numericValue: 30,
        acceptedStrings: ['30', '30 học sinh', '30 bạn'],
        formatHint: 'Nhập số học sinh chênh lệch.',
        unitLabel: 'học sinh',
      },
    },
  },
  {
    id: 'hk1-n4-c3',
    nodeId: 'hk1-bieu-do-du-lieu',
    semester: 'HK1',
    topic: 'Biểu đồ quạt tròn',
    difficulty: 'Thử thách',
    type: 'input',
    title: 'Phân tích biểu đồ quạt tròn thể thao',
    prompt:
      'Biểu đồ quạt tròn thể hiện kết quả khảo sát 200 học sinh khối 7 về môn thể thao yêu thích: Bóng đá 45%, Cầu lông 25%, Bơi lội 20%, Bóng rổ 10%. Hỏi số học sinh thích Bóng đá nhiều hơn số học sinh thích Bóng rổ bao nhiêu bạn?',
    diagram: 'pie-chart-sports',
    hints: [
      'Tìm hiệu phần trăm giữa Bóng đá và Bóng rổ: 45% - 10%.',
      'Nhân hiệu phần trăm vừa tìm được (35%) với tổng số 200 học sinh.',
    ],
    solution: {
      steps: [
        'Cách 1: Số học sinh thích Bóng đá là 200 × 45% = 90 (bạn). Số học sinh thích Bóng rổ là 200 × 10% = 20 (bạn). Chênh lệch là 90 - 20 = 70 (bạn).',
        'Cách 2: Hiệu tỉ lệ phần trăm là 45% - 10% = 35%. Số học sinh chênh lệch là 200 × 35% = 70 (bạn).',
      ],
      commonMistake:
        'Chỉ trả lời phần trăm chênh lệch (35%) mà quên quy đổi ra số lượng học sinh cụ thể.',
    },
    baseXp: 55,
    inputConfig: {
      kind: 'number',
      numericValue: 70,
      acceptedStrings: ['70', '70 bạn', '70 học sinh'],
      formatHint: 'Nhập số lượng học sinh.',
      unitLabel: 'bạn',
    },
  },

  // ==========================================
  // LÕI 5: TỈ LỆ THỨC & ĐẠI LƯỢNG TỈ LỆ (HK2)
  // ==========================================
  {
    id: 'hk2-n5-c1',
    nodeId: 'hk2-ti-le-thuc',
    semester: 'HK2',
    topic: 'Tỉ lệ thức',
    difficulty: 'Khởi động',
    type: 'input',
    title: 'Tìm ẩn số trong tỉ lệ thức',
    prompt: 'Tìm giá trị của x thỏa mãn tỉ lệ thức (x - 2) / 6 = -5 / 3.',
    hints: [
      'Áp dụng tính chất cơ bản của tỉ lệ thức: a/b = c/d => a·d = b·c.',
      'Ta có 3·(x - 2) = 6·(-5) = -30. Chia hai vế cho 3 rồi tìm x.',
    ],
    solution: {
      steps: [
        'Áp dụng tính chất tỉ lệ thức: 3(x - 2) = 6 × (-5) => 3(x - 2) = -30.',
        'Chia cả hai vế cho 3: x - 2 = -10.',
        'Chuyển vế đổi dấu: x = -10 + 2 = -8.',
        'Kiểm tra lại: (-8 - 2)/6 = -10/6 = -5/3 (đúng).',
      ],
      commonMistake:
        'Chuyển -2 sang vế phải nhưng quên đổi dấu thành +2 nên tính nhầm ra x = -12.',
    },
    baseXp: 30,
    inputConfig: {
      kind: 'number',
      numericValue: -8,
      acceptedStrings: ['-8'],
      formatHint: 'Nhập số nguyên (có dấu âm nếu là số âm).',
    },
  },
  {
    id: 'hk2-n5-c2',
    nodeId: 'hk2-ti-le-thuc',
    semester: 'HK2',
    topic: 'Đại lượng tỉ lệ nghịch',
    difficulty: 'Tăng tốc',
    type: 'input',
    title: 'Cân bằng cụm máy chủ sao lưu',
    prompt:
      'Một nhóm gồm 6 máy chủ có cùng năng suất cần 10 giờ để sao lưu xong kho dữ liệu. Nếu trung tâm bổ sung thêm 4 máy chủ cùng loại nữa, hỏi toàn bộ số máy đó hoàn thành việc sao lưu trong bao nhiêu giờ?',
    hints: [
      'Chú ý cụm từ "bổ sung thêm 4 máy" để tính đúng tổng số máy chủ lúc sau.',
      'Số máy chủ và thời gian hoàn thành là hai đại lượng tỉ lệ nghịch nên tích của chúng không đổi: 6 × 10 = (tổng số máy) × t.',
    ],
    solution: {
      steps: [
        'Tổng số máy chủ sau khi bổ sung thêm 4 máy là: 6 + 4 = 10 (máy).',
        'Vì năng suất mỗi máy như nhau nên số máy và thời gian hoàn thành là hai đại lượng tỉ lệ nghịch.',
        'Gọi thời gian cần thiết là t (giờ), ta có: 10 × t = 6 × 10 => t = 60 / 10 = 6 (giờ).',
      ],
      commonMistake:
        'Lấy nhầm số máy lúc sau là 4 thay vì 6 + 4 = 10, hoặc giải nhầm theo đại lượng tỉ lệ thuận.',
    },
    baseXp: 45,
    inputConfig: {
      kind: 'number',
      numericValue: 6,
      acceptedStrings: ['6', '6 giờ'],
      formatHint: 'Nhập số giờ hoàn thành.',
      unitLabel: 'giờ',
    },
  },
  {
    id: 'hk2-n5-c3',
    nodeId: 'hk2-ti-le-thuc',
    semester: 'HK2',
    topic: 'Dãy tỉ số bằng nhau',
    difficulty: 'Thử thách',
    type: 'code-lock',
    title: 'Chia quỹ điểm theo dãy tỉ số bằng nhau',
    prompt:
      'Tổng 90 điểm tích lũy được chia cho ba tổ A, B, C theo tỉ lệ 2 : 3 : 4. Hãy giải mã bộ ba số [Điểm A - Điểm B - Điểm C]:',
    hints: [
      'Gọi số điểm của ba tổ lần lượt là a, b, c. Ta có a/2 = b/3 = c/4 và a + b + c = 90.',
      'Áp dụng tính chất dãy tỉ số bằng nhau: a/2 = b/3 = c/4 = (a + b + c) / (2 + 3 + 4) = 90 / 9.',
    ],
    solution: {
      steps: [
        'Gọi điểm của ba tổ A, B, C lần lượt là a, b, c. Theo đề bài: a/2 = b/3 = c/4 và a + b + c = 90.',
        'Áp dụng tính chất dãy tỉ số bằng nhau: a/2 = b/3 = c/4 = (a + b + c) / (2 + 3 + 4) = 90 / 9 = 10.',
        'Suy ra: a = 2 × 10 = 20; b = 3 × 10 = 30; c = 4 × 10 = 40.',
      ],
      commonMistake:
        'Chia trực tiếp 90 cho từng số 2, 3, 4 thay vì chia cho tổng tỉ lệ (2 + 3 + 4 = 9).',
    },
    baseXp: 55,
    codeLockConfig: {
      slots: [
        { key: 'A', label: 'Điểm tổ A', expectedValue: 20 },
        { key: 'B', label: 'Điểm tổ B', expectedValue: 30 },
        { key: 'C', label: 'Điểm tổ C', expectedValue: 40 },
      ],
    },
  },

  // ==========================================
  // LÕI 6: BIỂU THỨC ĐẠI SỐ & ĐA THỨC (HK2)
  // ==========================================
  {
    id: 'hk2-n6-c1',
    nodeId: 'hk2-da-thuc',
    semester: 'HK2',
    topic: 'Giá trị của đa thức',
    difficulty: 'Khởi động',
    type: 'match-pairs',
    title: 'Định vị giá trị đa thức P(x)',
    prompt:
      'Cho đa thức P(x) = 2x² - 3x + 1. Hãy ghép mỗi biểu thức bên trái với giá trị đúng tương ứng:',
    hints: [
      'Thay lần lượt từng giá trị x = 0, 1, -1, 2 vào P(x) = 2x² - 3x + 1.',
      'Cẩn thận dấu khi thay x = -1: (-1)² = 1 và -3·(-1) = +3.',
    ],
    solution: {
      steps: [
        'P(0) = 2·0² - 3·0 + 1 = 1.',
        'P(1) = 2·1² - 3·1 + 1 = 2 - 3 + 1 = 0 (x = 1 là nghiệm của P(x)).',
        'P(-1) = 2·(-1)² - 3·(-1) + 1 = 2·1 + 3 + 1 = 6.',
        'P(2) = 2·2² - 3·2 + 1 = 8 - 6 + 1 = 3.',
      ],
      commonMistake:
        'Tính sai (-1)² = -1 hoặc quên đổi dấu phép nhân -3·(-1) = +3 khi tính P(-1).',
    },
    baseXp: 35,
    matchPairsConfig: {
      pairs: [
        { id: 'v1', left: 'P(0)', right: '1' },
        { id: 'v2', left: 'P(1)', right: '0' },
        { id: 'v3', left: 'P(-1)', right: '6' },
        { id: 'v4', left: 'P(2)', right: '3' },
      ],
    },
  },
  {
    id: 'hk2-n6-c2',
    nodeId: 'hk2-da-thuc',
    semester: 'HK2',
    topic: 'Phép trừ đa thức một biến',
    difficulty: 'Tăng tốc',
    type: 'spot-error',
    title: 'Truy vết lỗi phép trừ đa thức',
    prompt:
      'Tìm bước sai đầu tiên trong phép rút gọn M(x) = (3x² - 5x + 2) - (x² - 5x - 4) và nhập đa thức kết quả đúng (dạng ax^2 + b):',
    hints: [
      'Quan sát phép bỏ dấu ngoặc sau dấu trừ ở đa thức thứ hai: -(x² - 5x - 4).',
      'Khi bỏ ngoặc có dấu "-" phía trước, toàn bộ dấu của hạng tử bên trong đều đảo ngược: -x² + 5x + 4.',
    ],
    solution: {
      steps: [
        'Bước 1 SAI: Người giải giữ nguyên "- 5x - 4" thay vì đổi dấu thành "+ 5x + 4".',
        'Biến đổi đúng: M(x) = 3x² - 5x + 2 - x² + 5x + 4.',
        'Thu gọn các hạng tử cùng bậc: M(x) = (3x² - x²) + (-5x + 5x) + (2 + 4) = 2x² + 6.',
      ],
      commonMistake:
        'Chỉ đổi dấu hạng tử đầu tiên (-x²) khi trừ đa thức mà quên đổi dấu các hạng tử -5x và -4 phía sau.',
    },
    baseXp: 50,
    spotErrorConfig: {
      steps: [
        { label: 'Bước 1', content: 'M(x) = 3x² - 5x + 2 - x² - 5x - 4' },
        { label: 'Bước 2', content: 'M(x) = (3x² - x²) + (-5x - 5x) + (2 - 4)' },
        { label: 'Bước 3', content: 'M(x) = 2x² - 10x - 2' },
      ],
      correctErrorStepIndex: 0,
      correctionPrompt: 'Nhập biểu thức rút gọn đúng của M(x) (ví dụ: 2x^2 + 6):',
      correctionInput: {
        kind: 'expression',
        expressionValue: '2x^2 + 6',
        acceptedStrings: ['2x^2+6', '2x^2 + 6', '2x²+6', '2x² + 6', '6 + 2x^2'],
        formatHint: 'Nhập đa thức dùng x^2 (hoặc x²), ví dụ: 2x^2 + 6.',
      },
    },
  },
  {
    id: 'hk2-n6-c3',
    nodeId: 'hk2-da-thuc',
    semester: 'HK2',
    topic: 'Nghiệm của đa thức một biến',
    difficulty: 'Thử thách',
    type: 'order-steps',
    title: 'Xác định hệ số từ nghiệm đa thức',
    prompt:
      'Cho đa thức Q(x) = 3x² + ax - 8. Biết x = 2 là một nghiệm của đa thức Q(x). Hãy sắp xếp 4 bước sau theo đúng trình tự tìm hệ số a:',
    hints: [
      'Nhắc lại định nghĩa: x = 2 là nghiệm của đa thức Q(x) khi và chỉ khi Q(2) = 0.',
      'Thay x = 2 vào biểu thức Q(x) trước khi rút gọn các hằng số rồi mới giải tìm a.',
    ],
    solution: {
      steps: [
        'Bước 1: Nêu điều kiện nghiệm Q(2) = 0.',
        'Bước 2: Thay trực tiếp giá trị x = 2 vào đa thức Q(x).',
        'Bước 3: Tính lũy thừa 2² = 4 và thu gọn phần số 12 - 8 = 4.',
        'Bước 4: Chuyển vế giải 2a = -4 để tìm ra a = -2.',
      ],
      commonMistake:
        'Nhầm lẫn 3 · 2² thành (3 · 2)² = 36 thay vì thực hiện lũy thừa trước (3 · 4 = 12).',
    },
    baseXp: 55,
    orderStepsConfig: {
      correctSteps: [
        {
          id: 'q1',
          text: 'Vì x = 2 là nghiệm của đa thức Q(x) nên ta có Q(2) = 0.',
        },
        {
          id: 'q2',
          text: 'Thay x = 2 vào biểu thức: 3 · 2² + a · 2 - 8 = 0.',
        },
        {
          id: 'q3',
          text: 'Rút gọn phương trình: 12 + 2a - 8 = 0 hay 2a + 4 = 0.',
        },
        {
          id: 'q4',
          text: 'Giải được 2a = -4, suy ra a = -2.',
        },
      ],
    },
  },

  // ==========================================
  // LÕI 7: QUAN HỆ TAM GIÁC & LĂNG TRỤ ĐỨNG (HK2)
  // ==========================================
  {
    id: 'hk2-n7-c1',
    nodeId: 'hk2-tam-giac-lang-tru',
    semester: 'HK2',
    topic: 'Quan hệ giữa cạnh và góc trong tam giác',
    difficulty: 'Khởi động',
    type: 'order-steps',
    title: 'Sắp xếp thứ tự góc qua độ dài cạnh',
    prompt:
      'Cho tam giác ABC có AB = 5 cm, AC = 8 cm, BC = 6 cm. Sắp xếp 4 bước sau theo đúng trình tự so sánh số đo ba góc của ΔABC:',
    hints: [
      'Trong một tam giác, góc đối diện với cạnh lớn hơn là góc lớn hơn.',
      'Hãy sắp xếp thứ tự độ dài ba cạnh trước, sau đó chỉ ra góc đối diện của từng cạnh.',
    ],
    solution: {
      steps: [
        'Bước 1: So sánh trực tiếp độ dài ba cạnh: AB (5 cm) < BC (6 cm) < AC (8 cm).',
        'Bước 2: Xác định đúng góc đối diện mỗi cạnh (cạnh AB đối diện góc C, cạnh BC đối diện góc A, cạnh AC đối diện góc B).',
        'Bước 3: Áp dụng định lý quan hệ giữa cạnh và góc đối diện trong một tam giác.',
        'Bước 4: Kết luận thứ tự góc tương ứng: góc C < góc A < góc B.',
      ],
      commonMistake:
        'Nhầm góc đối diện của cạnh AB là góc A hoặc góc B thay vì chữ cái đỉnh còn lại là góc C.',
    },
    baseXp: 35,
    orderStepsConfig: {
      correctSteps: [
        {
          id: 'g1',
          text: 'So sánh độ dài ba cạnh của ΔABC ta có: AB < BC < AC (vì 5 < 6 < 8).',
        },
        {
          id: 'g2',
          text: 'Xác định góc đối diện tương ứng: đối diện cạnh AB là góc C, cạnh BC là góc A, cạnh AC là góc B.',
        },
        {
          id: 'g3',
          text: 'Áp dụng định lý quan hệ giữa cạnh và góc đối diện trong một tam giác.',
        },
        {
          id: 'g4',
          text: 'Kết luận thứ tự số đo góc từ nhỏ đến lớn: góc C < góc A < góc B.',
        },
      ],
    },
  },
  {
    id: 'hk2-n7-c2',
    nodeId: 'hk2-tam-giac-lang-tru',
    semester: 'HK2',
    topic: 'Hình lăng trụ đứng tam giác',
    difficulty: 'Tăng tốc',
    type: 'input',
    title: 'Tính thể tích khối lăng trụ đứng',
    prompt:
      'Một khối lăng trụ đứng tam giác có đáy là tam giác vuông với hai cạnh góc vuông dài 6 cm và 8 cm, cạnh huyền 10 cm, chiều cao lăng trụ là 12 cm. Tính thể tích của khối lăng trụ đó (đơn vị: cm³).',
    diagram: 'triangular-prism',
    hints: [
      'Thể tích lăng trụ đứng = Diện tích đáy × Chiều cao lăng trụ.',
      'Đáy là tam giác vuông có hai cạnh góc vuông 6 cm và 8 cm nên diện tích đáy là (6 × 8) / 2.',
    ],
    solution: {
      steps: [
        'Diện tích đáy (tam giác vuông) là: S_đáy = (6 × 8) / 2 = 24 (cm²).',
        'Thể tích khối lăng trụ đứng tam giác là: V = S_đáy × h = 24 × 12 = 288 (cm³).',
      ],
      commonMistake:
        'Quên chia 2 khi tính diện tích tam giác đáy (ra 576 cm³), hoặc dùng nhầm cạnh huyền 10 cm để tính diện tích đáy.',
    },
    baseXp: 45,
    inputConfig: {
      kind: 'number',
      numericValue: 288,
      acceptedStrings: ['288', '288 cm3', '288 cm^3', '288 cm³'],
      formatHint: 'Nhập giá trị thể tích (đơn vị cm³).',
      unitLabel: 'cm³',
    },
  },
  {
    id: 'hk2-n7-c3',
    nodeId: 'hk2-tam-giac-lang-tru',
    semester: 'HK2',
    topic: 'Bất đẳng thức tam giác',
    difficulty: 'Thử thách',
    type: 'input',
    title: 'Tìm chu vi tam giác cân hợp lệ',
    prompt:
      'Một tam giác cân có độ dài hai cạnh là 4 cm và 9 cm. Tính chu vi của tam giác cân đó (đơn vị: cm).',
    diagram: 'triangle-inequality',
    hints: [
      'Tam giác cân có hai cạnh bằng nhau, nên cạnh thứ ba chỉ có thể bằng 4 cm hoặc 9 cm.',
      'Kiểm tra bất đẳng thức tam giác (tổng hai cạnh bất kỳ phải lớn hơn cạnh còn lại) để loại trường hợp không tồn tại tam giác.',
    ],
    solution: {
      steps: [
        'Vì tam giác cân có độ dài hai cạnh là 4 cm và 9 cm nên cạnh thứ ba chỉ có thể là 4 cm hoặc 9 cm.',
        'Nếu cạnh thứ ba là 4 cm: bộ ba (4, 4, 9) không thỏa mãn bất đẳng thức tam giác vì 4 + 4 = 8 < 9 (loại).',
        'Nếu cạnh thứ ba là 9 cm: bộ ba (9, 9, 4) thỏa mãn vì 9 + 4 > 9 (nhận).',
        'Chu vi tam giác cân đó là: 9 + 9 + 4 = 22 (cm).',
      ],
      commonMistake:
        'Cộng ngay 4 + 4 + 9 = 17 cm mà quên kiểm tra điều kiện bất đẳng thức tam giác.',
    },
    baseXp: 60,
    inputConfig: {
      kind: 'number',
      numericValue: 22,
      acceptedStrings: ['22', '22 cm', '22cm'],
      formatHint: 'Nhập giá trị chu vi (đơn vị cm).',
      unitLabel: 'cm',
    },
  },

  // ==========================================
  // LÕI 8: BIẾN CỐ & XÁC SUẤT (HK2)
  // ==========================================
  {
    id: 'hk2-n8-c1',
    nodeId: 'hk2-xac-suat',
    semester: 'HK2',
    topic: 'Biến cố & Xác suất cơ bản',
    difficulty: 'Khởi động',
    type: 'match-pairs',
    title: 'Phân loại biến cố và xác suất gieo xúc xắc',
    prompt:
      'Gieo ngẫu nhiên một con xúc xắc cân đối 6 mặt (đánh số từ 1 đến 6). Hãy ghép mỗi biến cố với phân loại và giá trị xác suất đúng:',
    hints: [
      'Biến cố chắc chắn luôn xảy ra (xác suất bằng 1); biến cố không thể không bao giờ xảy ra (xác suất bằng 0).',
      'Đếm số mặt thuận lợi trên 6 mặt rồi rút gọn tỉ số (số mặt thuận lợi / 6).',
    ],
    solution: {
      steps: [
        'Số chấm nhỏ hơn 7 gồm {1, 2, 3, 4, 5, 6}: luôn xảy ra => Biến cố chắc chắn (xác suất = 1).',
        'Số chấm bằng 8: không thể xảy ra trên xúc xắc 6 mặt => Biến cố không thể (xác suất = 0).',
        'Số chấm chẵn gồm {2, 4, 6}: có 3/6 = 1/2 => Biến cố ngẫu nhiên (xác suất = 1/2).',
        'Số chấm chia hết cho 3 gồm {3, 6}: có 2/6 = 1/3 => Biến cố ngẫu nhiên (xác suất = 1/3).',
      ],
      commonMistake:
        'Quên rút gọn phân số xác suất (ví dụ để 3/6 thay vì 1/2) hoặc nhầm lẫn biến cố ngẫu nhiên với chắc chắn.',
    },
    baseXp: 35,
    matchPairsConfig: {
      pairs: [
        {
          id: 'x1',
          left: 'Xuất hiện mặt có số chấm nhỏ hơn 7',
          right: 'Biến cố chắc chắn (xác suất = 1)',
        },
        {
          id: 'x2',
          left: 'Xuất hiện mặt có số chấm bằng 8',
          right: 'Biến cố không thể (xác suất = 0)',
        },
        {
          id: 'x3',
          left: 'Xuất hiện mặt có số chấm chẵn',
          right: 'Biến cố ngẫu nhiên (xác suất = 1/2)',
        },
        {
          id: 'x4',
          left: 'Xuất hiện mặt có số chấm chia hết cho 3',
          right: 'Biến cố ngẫu nhiên (xác suất = 1/3)',
        },
      ],
    },
  },
  {
    id: 'hk2-n8-c2',
    nodeId: 'hk2-xac-suat',
    semester: 'HK2',
    topic: 'Đếm kết quả thuận lợi',
    difficulty: 'Tăng tốc',
    type: 'code-lock',
    title: 'Mã khóa bộ thẻ từ 1 đến 12',
    prompt:
      'Một hộp chứa 12 thẻ giống nhau được đánh số từ 1 đến 12. Rút ngẫu nhiên 1 thẻ. Hãy đếm số kết quả thuận lợi cho mỗi biến cố để giải mã khóa 3 ô [X - Y - Z]:',
    hints: [
      'Cẩn thận: số 1 KHÔNG phải là số nguyên tố. Các số nguyên tố nhỏ hơn hoặc bằng 12 là 2, 3, 5, 7, 11.',
      'Số chính phương là bình phương của số tự nhiên (1² = 1, 2² = 4, 3² = 9,...).',
    ],
    solution: {
      steps: [
        'X (số nguyên tố từ 1 đến 12): gồm {2, 3, 5, 7, 11} => có 5 thẻ (lưu ý số 1 không phải số nguyên tố).',
        'Y (chia hết cho 3 từ 1 đến 12): gồm {3, 6, 9, 12} => có 4 thẻ.',
        'Z (số chính phương từ 1 đến 12): gồm {1, 4, 9} => có 3 thẻ.',
      ],
      commonMistake:
        'Đếm nhầm số 1 vào tập số nguyên tố (ra 6) hoặc bỏ sót số 1 khi đếm số chính phương.',
    },
    baseXp: 50,
    codeLockConfig: {
      slots: [
        { key: 'X', label: 'Số thẻ ghi số nguyên tố', expectedValue: 5 },
        { key: 'Y', label: 'Số thẻ chia hết cho 3', expectedValue: 4 },
        { key: 'Z', label: 'Số thẻ ghi số chính phương', expectedValue: 3 },
      ],
    },
  },
  {
    id: 'hk2-n8-c3',
    nodeId: 'hk2-xac-suat',
    semester: 'HK2',
    topic: 'Xác suất kết hợp Bất đẳng thức tam giác',
    difficulty: 'Thử thách',
    type: 'input',
    title: 'Xác suất tạo thành cạnh tam giác',
    prompt:
      'Một hộp chứa các thẻ ghi tất cả các số nguyên dương có thể làm độ dài cạnh thứ ba (đơn vị cm) của một tam giác có hai cạnh là 3 cm và 5 cm (mỗi số một thẻ). Rút ngẫu nhiên 1 thẻ. Tính xác suất để rút được thẻ ghi SỐ CHẴN (nhập dạng phân số tối giản a/b hoặc số thập phân).',
    hints: [
      'Tìm các giá trị nguyên của cạnh c sao cho thỏa mãn bất đẳng thức tam giác: 5 - 3 < c < 5 + 3.',
      'Liệt kê các số nguyên từ 3 đến 7 (có 5 số), đếm xem có bao nhiêu số chẵn rồi lập tỉ số xác suất.',
    ],
    solution: {
      steps: [
        'Gọi độ dài cạnh thứ ba là c (nguyên dương, cm). Theo bất đẳng thức tam giác: 5 - 3 < c < 5 + 3 => 2 < c < 8.',
        'Vì c nguyên nên tập hợp các thẻ trong hộp là {3, 4, 5, 6, 7} (có 5 kết quả đồng khả năng).',
        'Trong tập trên có 2 thẻ ghi số chẵn là {4, 6} (2 kết quả thuận lợi).',
        'Xác suất rút được thẻ ghi số chẵn là 2/5 (hay 0,4).',
      ],
      commonMistake:
        'Lấy cả hai đầu mút 2 và 8 vào tập hợp giá trị của c (ra 7 thẻ thay vì 5 thẻ).',
    },
    baseXp: 70,
    inputConfig: {
      kind: 'number',
      numericValue: 0.4,
      requireReducedFraction: true,
      acceptedStrings: ['2/5', '0.4', '0,4'],
      formatHint: 'Nhập phân số tối giản a/b (ví dụ 2/5) hoặc số thập phân (0,4).',
    },
  },
];

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'badge-eagle-eye',
    title: 'Mắt Đại Bàng',
    description: 'Hoàn thành 1 thử thách Tìm lỗi sai ngay ở lần thử đầu tiên.',
    iconName: 'eye',
  },
  {
    id: 'badge-arithmetic-master',
    title: 'Kiện Tướng Số Học',
    description: 'Khôi phục Lõi 01 (Số hữu tỉ) và Lõi 05 (Tỉ lệ thức).',
    iconName: 'calculator',
  },
  {
    id: 'badge-geometry-architect',
    title: 'Kiến Trúc Sư Hình Học',
    description: 'Khôi phục trọn vẹn 3 lõi hình học (Lõi 02, Lõi 03 và Lõi 07).',
    iconName: 'compass',
  },
  {
    id: 'badge-probability-analyst',
    title: 'Nhà Phân Tích Dữ Liệu',
    description: 'Khôi phục Lõi 04 (Biểu đồ) và Lõi 08 (Biến cố & Xác suất).',
    iconName: 'dice',
  },
  {
    id: 'badge-persistent-explorer',
    title: 'Bền Bỉ Khám Phá',
    description: 'Đạt chuỗi 3 câu trả lời đúng liên tiếp và giải 1 câu Thử thách không dùng gợi ý.',
    iconName: 'flame',
  },
  {
    id: 'badge-logic-guardian',
    title: 'Vệ Binh Logic',
    description: 'Khôi phục toàn bộ 8 Lõi Dữ Liệu cả Học kỳ 1 và Học kỳ 2.',
    iconName: 'shield',
  },
];

export interface PersonalGoalDef {
  id: string;
  title: string;
  description: string;
  rewardHintTokens: number;
  rewardXp: number;
}

export const PERSONAL_GOALS: PersonalGoalDef[] = [
  {
    id: 'goal-streak-3',
    title: 'Đạt chuỗi 3 câu đúng liên tiếp',
    description: 'Duy trì sự tập trung và tính toán chính xác qua 3 thử thách liền nhau.',
    rewardHintTokens: 1,
    rewardXp: 25,
  },
  {
    id: 'goal-challenge-no-hint',
    title: 'Giải mã 1 câu Thử thách không cần dùng Gợi ý',
    description: 'Tự lực chinh phục một thử thách cấp độ cao nhất trong chặng.',
    rewardHintTokens: 2,
    rewardXp: 40,
  },
  {
    id: 'goal-spot-error-first-try',
    title: 'Hoàn thành 1 bài Tìm lỗi sai ở lần thử đầu tiên',
    description: 'Phát hiện chính xác bước sai và sửa lại đáp án ngay lần kiểm tra đầu.',
    rewardHintTokens: 1,
    rewardXp: 30,
  },
];

export function getChallengesForNode(nodeId: string): Challenge[] {
  return CHALLENGES.filter((c) => c.nodeId === nodeId);
}
